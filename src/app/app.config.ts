import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { BASE_URL } from './core/tokens/base-url.token';
import { urlInterceptor } from './core/interceptors/url.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    // Order matters: authInterceptor sits closest to the backend so it can swallow 401s
    // before errorInterceptor also shows a snackbar for them.
    provideHttpClient(withInterceptors([urlInterceptor, errorInterceptor, authInterceptor])),
    { provide: BASE_URL, useValue: 'http://localhost:3000/api' },
    provideClientHydration(),
    provideAnimationsAsync(),
  ],
};
