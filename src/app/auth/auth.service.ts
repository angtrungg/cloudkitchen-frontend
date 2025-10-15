import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError, BehaviorSubject, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8080';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isAuthenticatedSubject.asObservable();
  public userId: string | null = null;

  constructor(private http: HttpClient) {
    this.checkAuthStatus().subscribe();
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  checkAuthStatus(): Observable<any> {
    return this.http.get<{ authenticated: boolean; userId?: string }>(`${this.apiUrl}/user-34897828`, { withCredentials: true }).pipe(
      tap(response => {
        this.isAuthenticatedSubject.next(response.authenticated);
        if (response.authenticated && response.userId) {
          this.userId = response.userId;
        } else {
          this.userId = null;
        }
      }),
      catchError(error => {
        console.error('Auth status check failed:', error);
        this.isAuthenticatedSubject.next(false);
        this.userId = null;
        return throwError(() => new Error('Auth status check failed'));
      })
    );
  }

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post<{ userId: string; message?: string }>(`${this.apiUrl}/login-34897828`, credentials, { withCredentials: true }).pipe(
      tap(response => {
        if (response.userId) {
          this.userId = response.userId;
          this.isAuthenticatedSubject.next(true);
        }
      }),
      catchError(error => {
        console.error('Login error:', error);
        this.isAuthenticatedSubject.next(false);
        this.userId = null;
        return throwError(() => new Error(error.error?.message || 'Login failed'));
      })
    );
  }

  register(user: { email: string; password: string; fullname: string; role: string; phone: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/register-34897828`, user).pipe(
      catchError(error => {
        console.error('Registration error:', error);
        this.isAuthenticatedSubject.next(false);
        return throwError(() => new Error(error.error?.message || 'Registration failed'));
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout-34897828`, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.userId = null;
        this.isAuthenticatedSubject.next(false);
      }),
      catchError(error => {
        console.error('Logout error:', error);
        return throwError(() => new Error(error.message || 'Logout failed'));
      })
    );
  }

  setAuthenticated(isAuth: boolean): void {
    this.isAuthenticatedSubject.next(isAuth);
  }
}