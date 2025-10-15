import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  registerData = { email: '', password: '', fullname: '', role: '', phone: '' };
  error: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    if (this.registerData.email && this.registerData.password && this.registerData.fullname && this.registerData.role && this.registerData.phone) {
      this.authService.register(this.registerData).subscribe({
        next: (response) => {
          console.log('Registration successful:', response);
          this.authService.setAuthenticated(false); 
          this.router.navigate(['/login']); 
          this.error = null; 
        },
        error: (err) => {
          this.error = err.message || 'Registration failed';
        }
      });
    } else {
      this.error = 'Please fill in all fields';
    }
  }
}