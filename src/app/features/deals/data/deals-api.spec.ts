import { TestBed } from '@angular/core/testing';
import { DealsApi } from './deals-api';

describe('DealsApi', () => {
  let service: DealsApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DealsApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
