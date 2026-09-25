import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EMPTY, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { components } from '../model/api.model';
import { LOCAL_ERROR } from '../tokens/local-error.token';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (req.context.get(LOCAL_ERROR)) {
        return throwError(() => error);
      }

      snackBar.open(extractMessage(error), 'Dismiss', { duration: 5000 });
      return EMPTY; // Swallow error!
    }),
  );
};

// Server errors follow the ApiError schema; anything else (e.g. network failure) gets a generic message.
function extractMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    const apiError = error.error as components['schemas']['ApiError'] | undefined;
    return apiError?.error?.message ?? error.message ?? 'Unexpected error occurred.';
  }
  return 'Unexpected error occurred.';
}
