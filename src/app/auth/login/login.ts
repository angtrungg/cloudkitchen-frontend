import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginData = { email: '', password: '' };
  error: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    console.log('Login attempt with:', this.loginData);
    if (this.loginData.email && this.loginData.password) {
      const credentials = {
        email: this.loginData.email.toLowerCase(),
        password: this.loginData.password
      };
      console.log('Sending credentials:', credentials);
      this.authService.login(credentials).subscribe({
        next: (response) => {
          console.log('Login successful response:', response);
          this.authService.setAuthenticated(true);
          this.router.navigate(['/']);
          this.error = null;
        },
        error: (err) => {
          console.error('Login error details:', err);
          console.error('Full error object:', err);
          this.error = err.message || 'Invalid email or password';
        }
      });
    } else {
      this.error = 'Please fill in all fields';
    }
  }
}