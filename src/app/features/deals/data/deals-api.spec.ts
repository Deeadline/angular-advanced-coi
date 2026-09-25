import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DealsApi } from './deals-api';

describe('DealsApi', () => {
  let service: DealsApi;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(DealsApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
