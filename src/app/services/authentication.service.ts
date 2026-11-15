import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, computed } from '@angular/core';
import { Observable, switchMap, tap } from 'rxjs';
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
      .post<User>(`${this.apiUrl}/auth/login`, { username, password })
      .pipe(
        switchMap((authData) => {
          return this.http.get<User>(`${this.apiUrl}/users/${authData.id}`).pipe(
            // tap is better here because we aren't modifying the user object itself
            tap((fullUser) => {
              const completeUser = {
                ...fullUser,
                accessToken: authData.accessToken,
                refreshToken: authData.refreshToken
              };

              this._currentUser.set(completeUser);
              localStorage.setItem('auth_user', JSON.stringify(completeUser));
              localStorage.setItem('auth_token', authData.accessToken);
            })
          );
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