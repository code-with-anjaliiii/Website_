
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {  FormControl,  FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import { AuthService } from '../../auth-service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
 templateUrl: './forget-password.html',
  styleUrl: './forget-password.css'
})
export class ForgotPassword {
constructor(private auth: AuthService){}
  forgotForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    newPassword: new FormControl('',[
       Validators.required
    ])
  });
 submitForm() {
  if (this.forgotForm.invalid) {
    alert('Please fill all fields!');
    return;
  }
  const email = this.forgotForm.value.email!;
  const newPassword = this.forgotForm.value.newPassword!;
  const result = this.auth.forgotPassword(email, newPassword);

  if (result) {
    alert('Password updated successfully!');
    this.forgotForm.reset();
  } else {
    alert('Email not registered!');
  }
}
}
