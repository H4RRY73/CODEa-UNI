import { TestBed } from '@angular/core/testing';

import { Mining } from './mining';

describe('Mining', () => {
  let service: Mining;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mining);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
