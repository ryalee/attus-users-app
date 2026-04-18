import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UsersState } from './users.reducer';

export const selectUsersFeature = createFeatureSelector<UsersState>('users');

export const selectAllUsers = createSelector(
  selectUsersFeature,
  state => state.users,
);

export const selectUsersLoading = createSelector(
  selectUsersFeature,
  state => state.loading,
);

export const selectUsersError = createSelector(
  selectUsersFeature,
  state => state.error,
);

export const selectSelectedUserId = createSelector(
  selectUsersFeature,
  state => state.selectedUserId,
);

export const selectSaving = createSelector(
  selectUsersFeature,
  state => state.saving,
);

export const selectSelectedUser = createSelector(
  selectAllUsers,
  selectSelectedUserId,
  (users, id) => (id ? users.find(u => u.id === id) ?? null : null),
);
