import { createReducer, on } from "@ngrx/store";
import { User } from "../../core/models/user.model";
import { UsersActions } from "./users.actions";

export interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  selectedUserId: string | null;
  saving: boolean;
}

export const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  selectedUserId: null,
  saving: false,
};

export const usersReducer = createReducer(
  initialState,

  // Load
  on(UsersActions.loadUsers, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(UsersActions.loadUsersSuccess, (state, { users }) => ({
    ...state,
    loading: false,
    users,
  })),
  on(UsersActions.loadUsersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // Search
  on(UsersActions.searchUsers, (state) => ({ ...state, loading: true })),
  on(UsersActions.searchUsersSuccess, (state, { users }) => ({
    ...state,
    loading: false,
    users,
  })),

  // Create
  on(UsersActions.createUser, (state) => ({
    ...state,
    saving: true,
    error: null,
  })),
  on(UsersActions.createUserSuccess, (state, { user }) => ({
    ...state,
    saving: false,
    users: [...state.users, user],
  })),
  on(UsersActions.createUserFailure, (state, { error }) => ({
    ...state,
    saving: false,
    error,
  })),

  // Update
  on(UsersActions.updateUser, (state) => ({
    ...state,
    saving: true,
    error: null,
  })),
  on(UsersActions.updateUserSuccess, (state, { user }) => ({
    ...state,
    saving: false,
    users: state.users.map((u) => (u.id === user.id ? user : u)),
  })),
  on(UsersActions.updateUserFailure, (state, { error }) => ({
    ...state,
    saving: false,
    error,
  })),

  // Delete
  on(UsersActions.deleteUser, (state) => ({
    ...state,
    saving: true,
    error: null,
  })),
  on(UsersActions.deleteUserSuccess, (state, { id }) => ({
    ...state,
    saving: false,
    users: state.users.filter((u) => u.id !== id),
  })),
  on(UsersActions.deleteUserFailure, (state, { error }) => ({
    ...state,
    saving: false,
    error,
  })),

  // Selection
  on(UsersActions.selectUserForEdit, (state, { userId }) => ({
    ...state,
    selectedUserId: userId,
  })),
);
