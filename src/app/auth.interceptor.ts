import { HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

export const authInterceptor = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  console.log('Auth Interceptor: Processing request to', req.url);
  
  const authReq = req.clone({
    withCredentials: true
  });
  
  console.log('Auth Interceptor: Request sent with withCredentials: true');
  return next(authReq);
};