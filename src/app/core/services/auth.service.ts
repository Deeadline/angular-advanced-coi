import { Service } from '@angular/core';

// Mock implementation — no real login flow yet, always reports as authenticated.
@Service()
export class AuthService {
  getAuthToken(): string {
    return 'mock-dev-token';
  }
}
