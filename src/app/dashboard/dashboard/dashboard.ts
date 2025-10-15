import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardService } from './dashboard.service';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  userData: { email: string; fullname: string; role: string; userId: string } | null = null;
  stats: { totalRecipes: number; totalInventoryItems: number; totalUsers: number } | null = null;
  error: string | null = null;
  private statsSubscription: Subscription | null = null;

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.dashboardService.getUserData().subscribe({
      next: (data) => {
        this.userData = data;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load user data';
      }
    });

    this.statsSubscription = this.dashboardService.getStatsWithRefresh().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load statistics';
      }
    });
  }

  logout() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.error = err.message || 'Logout failed';
      }
    });
  }

  ngOnDestroy() {
    if (this.statsSubscription) {
      this.statsSubscription.unsubscribe();
    }
  }
}