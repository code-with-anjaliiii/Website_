import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  loginForm = new FormGroup({

    email: new FormControl('', [
      Validators.email,
      Validators.required
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ])

  });

  submitForm(): void {
    if (this.loginForm.get('email')?.hasError('required')) {
      alert('Email is required!');
      return;
    }

    if (this.loginForm.get('password')?.hasError('required')) {
      alert('Password is required!');
      return;
    }

    if (this.loginForm.get('password')?.hasError('minlength')) {
      alert('Password must be at least 8 characters!');
      return;
    }

    if (this.loginForm.get('email')?.hasError('email')) {
      alert('Please enter a valid email!');
      return;
    }
    const email = this.loginForm.value.email!;
    const password = this.loginForm.value.password!;
    const result = this.auth.login(email, password);

    if (result) {
      alert('Login Successful!');
      this.loginForm.reset();

      if (result.role === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.router.navigate(['/user-dashboard']);
      }

    } else {
      alert('Invalid Email or Password!');
    }
  }
}

