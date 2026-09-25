import { Component, input } from '@angular/core';

// Placeholder redirect target for AuthInterceptor's 401 handling — no real auth flow yet.
@Component({
  selector: 'app-login-page',
  template: `
    <section class="flex min-h-screen flex-col items-center justify-center gap-2 p-4 text-center">
      <h1 class="text-xl font-semibold">Mock login page</h1>
      @if (error()) {
        <p class="text-red-600">{{ error() }}</p>
      }
    </section>
  `,
})
export class LoginPage {
  // Bound automatically from the '?error=' query param via withComponentInputBinding().
  readonly error = input<string>('');
}
