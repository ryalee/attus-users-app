import { describe, it, expect } from 'vitest';
import { UsersState, initialState } from './users.reducer';
import {
  selectAllUsers,
  selectUsersLoading,
  selectUsersError,
  selectSelectedUserId,
  selectSaving,
  selectSelectedUser,
} from './users.selectors';
import { User } from '../../core/models/user.model';

const mockUser: User = {
  id: '1',
  name: 'Test User',
  email: 'test@test.com',
  cpf: '111.222.333-44',
  phone: '(11) 99999-9999',
  phoneType: 'celular',
};

const buildState = (partial: Partial<UsersState> = {}): { users: UsersState } => ({
  users: { ...initialState, ...partial },
});

describe('UsersSelectors', () => {
  it('selectAllUsers should return users array', () => {
    const state = buildState({ users: [mockUser] });
    expect(selectAllUsers(state)).toEqual([mockUser]);
  });

  it('selectUsersLoading should return loading flag', () => {
    expect(selectUsersLoading(buildState({ loading: true }))).toBe(true);
    expect(selectUsersLoading(buildState({ loading: false }))).toBe(false);
  });

  it('selectUsersError should return error string', () => {
    expect(selectUsersError(buildState({ error: 'Erro!' }))).toBe('Erro!');
    expect(selectUsersError(buildState({ error: null }))).toBeNull();
  });

  it('selectSelectedUserId should return selected user id', () => {
    expect(selectSelectedUserId(buildState({ selectedUserId: '1' }))).toBe('1');
    expect(selectSelectedUserId(buildState({ selectedUserId: null }))).toBeNull();
  });

  it('selectSaving should return saving flag', () => {
    expect(selectSaving(buildState({ saving: true }))).toBe(true);
  });

  it('selectSelectedUser should return the selected user object', () => {
    const state = buildState({ users: [mockUser], selectedUserId: '1' });
    expect(selectSelectedUser(state)).toEqual(mockUser);
  });

  it('selectSelectedUser should return null when no selection', () => {
    const state = buildState({ users: [mockUser], selectedUserId: null });
    expect(selectSelectedUser(state)).toBeNull();
  });

  it('selectSelectedUser should return null when id not found', () => {
    const state = buildState({ users: [mockUser], selectedUserId: '999' });
    expect(selectSelectedUser(state)).toBeNull();
  });
});
