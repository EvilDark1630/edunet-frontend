import { TestBed } from '@angular/core/testing';

import { PersonalAdministrativo } from './personal-administrativo';

describe('PersonalAdministrativo', () => {
  let service: PersonalAdministrativo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PersonalAdministrativo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
