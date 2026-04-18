import {
  Component,
  OnInit,
  inject,
  signal,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { User, UserFormValue, PhoneType } from '../../core/models/user.model';
import { UsersActions } from '../../store/users/users.actions';
import { selectSaving } from '../../store/users/users.selectors';

export interface UserDialogData {
  user: User | null;
}

function cpfValidator(control: AbstractControl) {
  const val: string = (control.value ?? '').replace(/\D/g, '');
  if (!val) return null;
  if (val.length !== 11 || /^(\d)\1+$/.test(val)) return { cpfInvalid: true };

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += +val[i] * (10 - i);
  let r = (sum * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  if (r !== +val[9]) return { cpfInvalid: true };

  sum = 0;
  for (let i = 0; i < 10; i++) sum += +val[i] * (11 - i);
  r = (sum * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  if (r !== +val[10]) return { cpfInvalid: true };

  return null;
}

function phoneValidator(control: AbstractControl) {
  const val: string = (control.value ?? '').replace(/\D/g, '');
  if (!val) return null;
  return val.length >= 10 && val.length <= 11 ? null : { phoneInvalid: true };
}

@Component({
  selector: 'app-user-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
  ],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  private fb        = inject(FormBuilder);
  private store     = inject(Store);
  private dialogRef = inject(MatDialogRef<UserFormComponent>);
  readonly data     = inject<UserDialogData>(MAT_DIALOG_DATA);

  saving$ = this.store.select(selectSaving);

  form!: FormGroup;

  phoneTypes: { value: PhoneType; label: string }[] = [
    { value: 'celular',     label: 'Celular'     },
    { value: 'residencial', label: 'Residencial' },
    { value: 'comercial',   label: 'Comercial'   },
  ];

  get isEdit(): boolean {
    return !!this.data.user;
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      name:      [this.data.user?.name      ?? '', [Validators.required, Validators.minLength(3)]],
      email:     [this.data.user?.email     ?? '', [Validators.required, Validators.email]],
      cpf:       [this.data.user?.cpf       ?? '', [Validators.required, cpfValidator]],
      phone:     [this.data.user?.phone     ?? '', [Validators.required, phoneValidator]],
      phoneType: [this.data.user?.phoneType ?? 'celular', Validators.required],
    });
  }

  getError(field: string): string {
    const ctrl = this.form.get(field);
    if (!ctrl || !ctrl.touched || ctrl.valid) return '';
    if (ctrl.hasError('required'))    return 'Campo obrigatório';
    if (ctrl.hasError('email'))       return 'E-mail inválido';
    if (ctrl.hasError('minlength'))   return 'Mínimo 3 caracteres';
    if (ctrl.hasError('cpfInvalid'))  return 'CPF inválido';
    if (ctrl.hasError('phoneInvalid')) return 'Telefone inválido';
    return '';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value as UserFormValue;

    if (this.isEdit && this.data.user) {
      this.store.dispatch(UsersActions.updateUser({ id: this.data.user.id, data: value }));
    } else {
      this.store.dispatch(UsersActions.createUser({ data: value }));
    }

    this.dialogRef.close(true);
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
