import { TestBed } from '@angular/core/testing';

import { PlaneacionesService } from './planeaciones.service';

describe('PlaneacionesService', () => {
  let service: PlaneacionesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlaneacionesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
