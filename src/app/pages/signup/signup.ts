import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormControl, FormGroup,Validators, ReactiveFormsModule} from '@angular/forms';
import { RouterLink} from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../auth-service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
 constructor(private auth: AuthService,
  private router: Router
 ){}
  signupForm = new FormGroup({
    name: new FormControl('', Validators.required),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

     password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
        ]),
  confirmPassword: new FormControl('', [
      Validators.required
        ])

  });

  submitForm() {
    // if (this.signupForm.invalid) {
    //   alert('Please fill all fields correctly!');
    //   return;
    // }
    if (this.signupForm.get('password')?.hasError('minlength')) {
  alert('Password must be at least 8 characters!');
  return;
}

    const password = this.signupForm.value.password;
    const confirmPassword = this.signupForm.value.confirmPassword;

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
  const user = {
  name: this.signupForm.value.name,
  email: this.signupForm.value.email,
  password: this.signupForm.value.password
};
const result = this.auth.signup(user);

if (result) {
  alert('Registration successful!');
    this.router.navigate(['/login']);
  this.signupForm.reset();
   
}
}
}
