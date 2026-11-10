import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, computed } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  private http = inject(HttpClient);
  private apiUrl = 'https://dummyjson.com';
  private _currentUser = signal<User | null>(this.loadUserFromStorage());
  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this._currentUser() !== null);

  login(username: string, password: string): Observable<User> {
    return this.http
      .post<User>(`${this.apiUrl}/auth/login`, { username: username, password: password })
      .pipe(
        tap((user) => {
          this._currentUser.set(user);
          localStorage.setItem('auth_user', JSON.stringify(user));
          localStorage.setItem('auth_token', user.accessToken);
        })
      );
  }

  logout(): void {
    this._currentUser.set(null);
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_token');
  }

  private loadUserFromStorage(): User | null {
    try {
      const raw = localStorage.getItem('auth_user');
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }
}