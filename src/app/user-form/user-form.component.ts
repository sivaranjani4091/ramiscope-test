import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../models/user';
import { emailRegexValidator } from '../validators/mail-validator';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-user-form',
   imports: [ ReactiveFormsModule,CommonModule],
   templateUrl: './user-form.component.html',
   styleUrl: './user-form.component.scss'
})
export class UserFormComponent {
  @Input() selectedUser!: User | null;  
  @Output() formSubmit = new EventEmitter<User>();

  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      id: [0],
      name: ['', [Validators.required, Validators.minLength(3)]],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, emailRegexValidator]]
    });
  }

  ngOnChanges() {
    if (this.selectedUser) {
      this.userForm.patchValue(this.selectedUser);
    }
  }

  onSubmit() {
    if (this.userForm.valid) {
      this.formSubmit.emit(this.userForm.value);
      this.userForm.reset();
    }
  }
}
