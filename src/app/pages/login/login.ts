import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private routes: Router = inject(Router);

  loginObj = {
    username: '',
    password: '',
  };

  login() {
    if (
      this.loginObj.username === 'admin' &&
      this.loginObj.password === 'admin'
    ) {
      alert('Login successful!');
      this.routes.navigateByUrl('/dashboard');
    } else {
      alert('Invalid credentials. Please try again.');
    }
  }
}
