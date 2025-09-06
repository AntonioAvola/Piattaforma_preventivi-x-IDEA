import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private Api = 'http://localhost:3000/api/';
  private tokenKey = 'accessToken';

  private isLoggedSubject = new BehaviorSubject<boolean>(this.isAuthenticated());
  isLogged$ = this.isLoggedSubject.asObservable();

  constructor(private http: HttpClient) { }


  login(email: string, password: string): Observable<any> {
    const body = { email, password };
  return this.http.post<any>(this.Api + 'login', body).pipe(
    tap((res) => {
      console.log('Risposta login:', res);
      if (res && res.username) {
        localStorage.setItem('username', res.username);
        localStorage.setItem('email', res.email);
        this.setToken(res.token);
        console.log('Token salvato:', localStorage.getItem('accessToken'));
        this.isLoggedSubject.next(true);
      }
    }),
    catchError((err) => {
      console.error(err);
      return throwError(err);
    })
  );
  }

  register(username: string, email: string, password: string): Observable<any> {
    const body = { username ,email, password };
    return this.http.post(this.Api+'register', body);
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  removeToken(): void {
    localStorage.removeItem(this.tokenKey);
    this.isLoggedSubject.next(false);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getUsername(): string {
    return localStorage.getItem('username') || '';
  }

  getEmail(): string {
    return localStorage.getItem('email') || '';
  }

}
