import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
    providedIn: 'root',
})
export class AuthenticationService {
    private http = inject(HttpClient);
    private apiUrl = 'https://dummyjson.com';

    login(username: string, password: string): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/auth/login`, { username, password });
    }
}
