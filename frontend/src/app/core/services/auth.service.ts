import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthResponse, Consumer } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = 'http://localhost:8080/api/consumers';
  private currentUserSubject = new BehaviorSubject<Consumer | null>(this.loadUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  private loadUser(): Consumer | null {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }

  get currentUser(): Consumer | null {
    return this.currentUserSubject.value;
  }

  get token(): string | null {
    return localStorage.getItem('token');
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API}/login`, { email, password }).pipe(
      tap(res => {
        if (res.token && res.consumer) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.consumer));
          this.currentUserSubject.next(res.consumer);
        }
      })
    );
  }

  register(name: string, email: string, phone: string, password: string, confirmPassword: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API}/register`, { name, email, phone, password, confirmPassword }).pipe(
      tap(res => {
        if (res.token && res.consumer) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.consumer));
          this.currentUserSubject.next(res.consumer);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }
}
