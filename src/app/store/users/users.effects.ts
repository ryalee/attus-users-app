import { Injectable, inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, map, switchMap, exhaustMap } from "rxjs/operators";
import { of } from "rxjs";

import { UsersService } from "../../core/services/users.service";
import { UsersActions } from "./users.actions";

@Injectable()
export class UsersEffects {
  private actions$ = inject(Actions);
  private usersService = inject(UsersService);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUsers),
      switchMap(() =>
        this.usersService.getUsers().pipe(
          map((users) => UsersActions.loadUsersSuccess({ users })),
          catchError((err) =>
            of(
              UsersActions.loadUsersFailure({
                error: err.message ?? "Erro ao carregar usuários",
              }),
            ),
          ),
        ),
      ),
    ),
  );

  searchUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.searchUsers),
      switchMap(({ term }) =>
        this.usersService
          .searchUsers(term)
          .pipe(map((users) => UsersActions.searchUsersSuccess({ users }))),
      ),
    ),
  );

  createUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.createUser),
      exhaustMap(({ data }) =>
        this.usersService.createUser(data).pipe(
          map((user) => UsersActions.createUserSuccess({ user })),
          catchError((err) =>
            of(
              UsersActions.createUserFailure({
                error: err.message ?? "Erro ao criar usuário",
              }),
            ),
          ),
        ),
      ),
    ),
  );

  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.updateUser),
      exhaustMap(({ id, data }) =>
        this.usersService.updateUser(id, data).pipe(
          map((user) => UsersActions.updateUserSuccess({ user })),
          catchError((err) =>
            of(
              UsersActions.updateUserFailure({
                error: err.message ?? "Erro ao atualizar usuário",
              }),
            ),
          ),
        ),
      ),
    ),
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.deleteUser),
      exhaustMap(({ id }) =>
        this.usersService.deleteUser(id).pipe(
          map(() => UsersActions.deleteUserSuccess({ id })),
          catchError((err) =>
            of(
              UsersActions.deleteUserFailure({
                error: err.message ?? "Erro ao remover usuário",
              }),
            ),
          ),
        ),
      ),
    ),
  );
}
