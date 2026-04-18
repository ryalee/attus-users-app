import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { User, UserFormValue } from "../../core/models/user.model";

export const UsersActions = createActionGroup({
  source: "Users",
  events: {
    "Load Users": emptyProps(),
    "Load Users Success": props<{ users: User[] }>(),
    "Load Users Failure": props<{ error: string }>(),

    "Search Users": props<{ term: string }>(),
    "Search Users Success": props<{ users: User[] }>(),

    "Create User": props<{ data: UserFormValue }>(),
    "Create User Success": props<{ user: User }>(),
    "Create User Failure": props<{ error: string }>(),

    "Update User": props<{ id: string; data: UserFormValue }>(),
    "Update User Success": props<{ user: User }>(),
    "Update User Failure": props<{ error: string }>(),

    "Delete User": props<{ id: string }>(),
    "Delete User Success": props<{ id: string }>(),
    "Delete User Failure": props<{ error: string }>(),

    "Select User For Edit": props<{ userId: string | null }>(),
  },
});
