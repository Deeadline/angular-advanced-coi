import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { EMPTY, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (req.headers.has('Authorization')) return next(req); // Override:

  // TODO: choose authorization method for route / for server - HttpContextTOKEN - A / B

  const authReq = req.clone({
    setHeaders: { Authorization: `Bearer ${authService.getAuthToken()}` },
  });

  return next(authReq).pipe(
    catchError((error: unknown) => {
      // Swallow 401s here (after redirecting) so errorInterceptor doesn't also show a snackbar for them.
      if (error instanceof HttpErrorResponse && error.status === 401) {
        router.navigate(['/login'], { queryParams: { error: 'unauthorized' } });
        return EMPTY;
      }
      return throwError(() => error);
    }),
  );
};
