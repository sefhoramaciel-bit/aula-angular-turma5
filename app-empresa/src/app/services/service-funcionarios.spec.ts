import { TestBed } from '@angular/core/testing';

import { ServiceFuncionarios } from './service-funcionarios';

describe('ServiceFuncionarios', () => {
  let service: ServiceFuncionarios;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceFuncionarios);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
