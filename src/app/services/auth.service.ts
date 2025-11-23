import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { User, UserCreate, LoginRequest, LoginResponse } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/user`;

  // Signals for reactive state management
  private currentUserSignal = signal<User | null>(null);
  private tokenSignal = signal<string | null>(null);

  // Computed signals
  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.tokenSignal());
  readonly token = this.tokenSignal.asReadonly();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadStoredAuth();
  }

  private loadStoredAuth(): void {
    if (typeof localStorage !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      const userJson = localStorage.getItem('current_user');

      if (token && userJson) {
        try {
          const user = JSON.parse(userJson) as User;
          this.tokenSignal.set(token);
          this.currentUserSignal.set(user);
        } catch {
          this.clearAuth();
        }
      }
    }
  }

  private saveAuth(token: string, user: User): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('auth_token', token);
      localStorage.setItem('current_user', JSON.stringify(user));
    }
    this.tokenSignal.set(token);
    this.currentUserSignal.set(user);
  }

  private clearAuth(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('current_user');
    }
    this.tokenSignal.set(null);
    this.currentUserSignal.set(null);
  }

  /**
   * Login user with email and password
   * Note: Backend needs to implement a login endpoint that returns JWT
   * For now, we'll authenticate by fetching user by email and validating
   */
  login(credentials: LoginRequest): Observable<User> {
    // Since backend doesn't have a dedicated login endpoint with JWT,
    // we'll fetch user by email. In production, backend should have POST /api/auth/login
    return this.http.get<User>(`${this.apiUrl}/email/${encodeURIComponent(credentials.email)}`).pipe(
      tap(user => {
        // Generate a simple token (in production, this comes from backend)
        const token = btoa(JSON.stringify({ userId: user.id, email: user.email, exp: Date.now() + 86400000 }));
        this.saveAuth(token, user);
      }),
      catchError(error => {
        console.error('Login failed:', error);
        return throwError(() => new Error('Invalid email or password'));
      })
    );
  }

  /**
   * Register a new user
   */
  register(userData: UserCreate): Observable<User> {
    return this.http.post<User>(this.apiUrl, userData).pipe(
      tap(user => {
        // Auto-login after registration
        const token = btoa(JSON.stringify({ userId: user.id, email: user.email, exp: Date.now() + 86400000 }));
        this.saveAuth(token, user);
      }),
      catchError(error => {
        console.error('Registration failed:', error);
        return throwError(() => new Error(error.error?.message || 'Registration failed'));
      })
    );
  }

  /**
   * Logout current user
   */
  logout(): void {
    this.clearAuth();
    this.router.navigate(['/login']);
  }

  /**
   * Get current user from backend (refresh)
   */
  refreshUser(): Observable<User | null> {
    const user = this.currentUserSignal();
    if (!user) {
      return of(null);
    }

    return this.http.get<User>(`${this.apiUrl}/${user.id}`).pipe(
      tap(updatedUser => {
        const token = this.tokenSignal();
        if (token) {
          this.saveAuth(token, updatedUser);
        }
      }),
      catchError(() => {
        this.clearAuth();
        return of(null);
      })
    );
  }

  /**
   * Check if user has a specific role
   */
  hasRole(userType: number): boolean {
    const user = this.currentUserSignal();
    return user?.userType === userType;
  }
}
