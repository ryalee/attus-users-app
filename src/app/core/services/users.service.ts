import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, map, catchError, switchMap } from 'rxjs/operators';
import { User, UserFormValue } from '../models/user.model';

const MOCK_USERS: User[] = [
  { id: '1', name: 'Ana Paula Souza',    email: 'ana@email.com',    cpf: '111.222.333-44', phone: '(11) 99999-0001', phoneType: 'celular'     },
  { id: '2', name: 'Bruno Ferreira',     email: 'bruno@email.com',  cpf: '222.333.444-55', phone: '(21) 98888-0002', phoneType: 'celular'     },
  { id: '3', name: 'Carla Mendes',       email: 'carla@email.com',  cpf: '333.444.555-66', phone: '(31) 3333-0003',  phoneType: 'residencial' },
  { id: '4', name: 'Diego Oliveira',     email: 'diego@email.com',  cpf: '444.555.666-77', phone: '(41) 97777-0004', phoneType: 'celular'     },
  { id: '5', name: 'Elisa Costa',        email: 'elisa@email.com',  cpf: '555.666.777-88', phone: '(51) 3222-0005',  phoneType: 'comercial'   },
  { id: '6', name: 'Felipe Rocha',       email: 'felipe@email.com', cpf: '666.777.888-99', phone: '(61) 96666-0006', phoneType: 'celular'     },
];

@Injectable({ providedIn: 'root' })
export class UsersService {
  // Simula banco em memória
  private users = [...MOCK_USERS];

  /** Retorna todos os usuários com delay simulado */
  getUsers(): Observable<User[]> {
    return of([...this.users]).pipe(delay(600));
  }

  /** Busca com debounce gerenciado pelo consumidor; filtra por nome */
  searchUsers(term: string): Observable<User[]> {
    const lower = term.toLowerCase().trim();
    const result = lower
      ? this.users.filter(u => u.name.toLowerCase().includes(lower))
      : [...this.users];
    return of(result).pipe(delay(400));
  }

  getById(id: string): Observable<User> {
    const user = this.users.find(u => u.id === id);
    return user
      ? of({ ...user }).pipe(delay(300))
      : throwError(() => new Error('Usuário não encontrado'));
  }

  createUser(data: UserFormValue): Observable<User> {
    const newUser: User = {
      ...data,
      id: String(Date.now()),
    };
    this.users = [...this.users, newUser];
    return of({ ...newUser }).pipe(delay(500));
  }

  updateUser(id: string, data: UserFormValue): Observable<User> {
    const updated: User = { ...data, id };
    this.users = this.users.map(u => (u.id === id ? updated : u));
    return of({ ...updated }).pipe(delay(500));
  }

  deleteUser(id: string): Observable<void> {
    this.users = this.users.filter(u => u.id !== id);
    return of(undefined).pipe(delay(300));
  }
}
