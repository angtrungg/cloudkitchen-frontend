import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timer } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getUserData(): Observable<{ email: string; fullname: string; role: string; userId: string }> {
    return this.http.get<{ email: string; fullname: string; role: string; userId: string }>(`${this.apiUrl}/user-34897828`, { withCredentials: true });
  }

  getStats(): Observable<{ totalRecipes: number; totalInventoryItems: number; totalUsers: number }> {
    return this.http.get<{ totalRecipes: number; totalInventoryItems: number; totalUsers: number }>(`${this.apiUrl}/stats-34897828`, { withCredentials: true });
  }

  getStatsWithRefresh(): Observable<{ totalRecipes: number; totalInventoryItems: number; totalUsers: number }> {
    return timer(0, 30000).pipe(mergeMap(() => this.getStats()));
  }
}