import { HttpContextToken } from '@angular/common/http';

// Set to true on a request's HttpContext to opt out of the global ErrorInterceptor snackbar.
export const LOCAL_ERROR = new HttpContextToken<boolean>(() => false);
