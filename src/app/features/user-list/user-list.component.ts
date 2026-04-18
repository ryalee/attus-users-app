import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  inject,
  DestroyRef,
} from "@angular/core";
import { CommonModule, AsyncPipe } from "@angular/common";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatChipsModule } from "@angular/material/chips";
import { Store } from "@ngrx/store";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  tap,
} from "rxjs/operators";
import { Subject } from "rxjs";

import { UsersActions } from "../../store/users/users.actions";
import {
  selectAllUsers,
  selectUsersLoading,
  selectUsersError,
} from "../../store/users/users.selectors";
import { User } from "../../core/models/user.model";
import {
  UserFormComponent,
  UserDialogData,
} from "../user-form/user-form.component";

@Component({
  selector: "app-user-list",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    AsyncPipe,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatTooltipModule,
    MatChipsModule,
  ],
  templateUrl: "./user-list.component.html",
  styleUrls: ["./user-list.component.scss"],
})
export class UserListComponent implements OnInit {
  private store = inject(Store);
  private dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);

  users$ = this.store.select(selectAllUsers);
  loading$ = this.store.select(selectUsersLoading);
  error$ = this.store.select(selectUsersError);

  searchControl = new FormControl("", { nonNullable: true });

  ngOnInit(): void {
    // Carrega os usuários na inicialização
    this.store.dispatch(UsersActions.loadUsers());

    // Debounce de 300ms + switchMap para cancelar requisição anterior
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() =>
          this.store.dispatch(
            UsersActions.searchUsers({ term: this.searchControl.value }),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  openCreateDialog(): void {
    const data: UserDialogData = { user: null };
    this.dialog.open(UserFormComponent, {
      data,
      width: "520px",
      disableClose: true,
    });
  }

  openEditDialog(user: User): void {
    this.store.dispatch(UsersActions.selectUserForEdit({ userId: user.id }));
    const data: UserDialogData = { user };
    this.dialog
      .open(UserFormComponent, {
        data,
        width: "520px",
        disableClose: true,
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.store.dispatch(UsersActions.selectUserForEdit({ userId: null }));
      });
  }

  retry(): void {
    this.store.dispatch(UsersActions.loadUsers());
  }

  trackByUserId(_: number, user: User): string {
    return user.id;
  }

  phoneTypeLabel(type: string): string {
    const map: Record<string, string> = {
      celular: "Celular",
      residencial: "Residencial",
      comercial: "Comercial",
    };
    return map[type] ?? type;
  }

  confirmDelete(user: User): void {
    const confirmed = window.confirm(`Deseja remover "${user.name}"?`);
    if (confirmed) {
      this.store.dispatch(UsersActions.deleteUser({ id: user.id }));
    }
  }
}
