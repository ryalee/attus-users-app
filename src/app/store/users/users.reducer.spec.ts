import { describe, it, expect } from 'vitest';
import { usersReducer, initialState, UsersState } from './users.reducer';
import { UsersActions } from './users.actions';
import { User } from '../../core/models/user.model';

const mockUser: User = {
  id: '1',
  name: 'Test User',
  email: 'test@test.com',
  cpf: '111.222.333-44',
  phone: '(11) 99999-9999',
  phoneType: 'celular',
};

describe('UsersReducer', () => {
  it('should return initial state', () => {
    const state = usersReducer(undefined, { type: '@@INIT' } as any);
    expect(state).toEqual(initialState);
  });

  it('loadUsers should set loading=true', () => {
    const state = usersReducer(initialState, UsersActions.loadUsers());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('loadUsersSuccess should set users and loading=false', () => {
    const state = usersReducer(
      { ...initialState, loading: true },
      UsersActions.loadUsersSuccess({ users: [mockUser] }),
    );
    expect(state.loading).toBe(false);
    expect(state.users).toEqual([mockUser]);
  });

  it('loadUsersFailure should set error and loading=false', () => {
    const state = usersReducer(
      { ...initialState, loading: true },
      UsersActions.loadUsersFailure({ error: 'Erro!' }),
    );
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Erro!');
  });

  it('createUserSuccess should append user', () => {
    const initial: UsersState = { ...initialState, users: [] };
    const state = usersReducer(initial, UsersActions.createUserSuccess({ user: mockUser }));
    expect(state.users).toHaveLength(1);
    expect(state.users[0]).toEqual(mockUser);
    expect(state.saving).toBe(false);
  });

  it('updateUserSuccess should update existing user', () => {
    const updated = { ...mockUser, name: 'Updated Name' };
    const initial: UsersState = { ...initialState, users: [mockUser] };
    const state = usersReducer(initial, UsersActions.updateUserSuccess({ user: updated }));
    expect(state.users[0].name).toBe('Updated Name');
  });

  it('selectUserForEdit should set selectedUserId', () => {
    const state = usersReducer(initialState, UsersActions.selectUserForEdit({ userId: '42' }));
    expect(state.selectedUserId).toBe('42');
  });

  it('selectUserForEdit with null should clear selectedUserId', () => {
    const state = usersReducer(
      { ...initialState, selectedUserId: '42' },
      UsersActions.selectUserForEdit({ userId: null }),
    );
    expect(state.selectedUserId).toBeNull();
  });

  it('searchUsersSuccess should replace users list', () => {
    const initial: UsersState = { ...initialState, users: [mockUser] };
    const newUser: User = { ...mockUser, id: '2', name: 'Another User' };
    const state = usersReducer(initial, UsersActions.searchUsersSuccess({ users: [newUser] }));
    expect(state.users).toHaveLength(1);
    expect(state.users[0].id).toBe('2');
  });

  it('createUser should set saving=true', () => {
    const state = usersReducer(initialState, UsersActions.createUser({ data: {
      name: 'A',
      email: 'a@a.com',
      cpf: '000.000.000-00',
      phone: '(11) 0000-0000',
      phoneType: 'celular',
    }}));
    expect(state.saving).toBe(true);
  });
});
