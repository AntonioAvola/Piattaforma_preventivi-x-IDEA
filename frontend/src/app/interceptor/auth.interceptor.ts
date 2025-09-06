import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    const accessToken = localStorage.getItem('accessToken');
   

    const authReq = request.clone({
      headers: request.headers.set('auth-token', `${accessToken}`)
    });

    return next.handle(authReq);
  }

}
