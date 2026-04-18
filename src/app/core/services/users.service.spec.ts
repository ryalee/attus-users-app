import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { UsersService } from './users.service';
import { firstValueFrom } from 'rxjs';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [UsersService] });
    service = TestBed.inject(UsersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getUsers() should return 6 mock users', async () => {
    const users = await firstValueFrom(service.getUsers());
    expect(users.length).toBe(6);
  });

  it('searchUsers() should filter by name case-insensitively', async () => {
    const result = await firstValueFrom(service.searchUsers('ana'));
    expect(result.every(u => u.name.toLowerCase().includes('ana'))).toBe(true);
  });

  it('searchUsers() with empty term returns all users', async () => {
    const all = await firstValueFrom(service.getUsers());
    const searched = await firstValueFrom(service.searchUsers(''));
    expect(searched.length).toBe(all.length);
  });

  it('createUser() should add a user', async () => {
    const newUser = await firstValueFrom(
      service.createUser({
        name: 'Test User',
        email: 'test@test.com',
        cpf: '123.456.789-09',
        phone: '(11) 91111-2222',
        phoneType: 'celular',
      }),
    );
    expect(newUser.id).toBeTruthy();
    expect(newUser.name).toBe('Test User');

    const users = await firstValueFrom(service.getUsers());
    expect(users.find(u => u.id === newUser.id)).toBeTruthy();
  });

  it('updateUser() should update an existing user', async () => {
    const users = await firstValueFrom(service.getUsers());
    const target = users[0];

    const updated = await firstValueFrom(
      service.updateUser(target.id, {
        ...target,
        name: 'Nome Alterado',
      }),
    );
    expect(updated.name).toBe('Nome Alterado');
  });

  it('getById() should return a user', async () => {
    const users = await firstValueFrom(service.getUsers());
    const user = await firstValueFrom(service.getById(users[0].id));
    expect(user.id).toBe(users[0].id);
  });

  it('getById() should throw for unknown id', async () => {
    await expect(firstValueFrom(service.getById('nonexistent'))).rejects.toThrow();
  });

  it('deleteUser() should remove a user', async () => {
    const users = await firstValueFrom(service.getUsers());
    const target = users[0];

    await firstValueFrom(service.deleteUser(target.id));
    const remaining = await firstValueFrom(service.getUsers());
    expect(remaining.find(u => u.id === target.id)).toBeUndefined();
  });
});
