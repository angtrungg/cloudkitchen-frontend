import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent implements OnInit {
  isLoggedIn: boolean = false;
  userName: string = 'Guest';

  constructor(public router: Router, private authService: AuthService) {}

  ngOnInit() {
    const sessionId = document.cookie.split('; ').find(row => row.startsWith('sessionId='))?.split('=')[1];
    if (sessionId) {
      this.authService.checkAuthStatus().subscribe(() => {
        this.updateAuthState();
      });
    } else {
      this.updateAuthState();
    }
  }

  private updateAuthState() {
    this.authService.isLoggedIn$.subscribe((isLoggedIn: boolean) => {
      this.isLoggedIn = isLoggedIn;
      this.userName = isLoggedIn ? (this.authService.userId || 'Ta Le Anh Trung') : 'Guest';
    });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.navigateToLogin();
    });
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}