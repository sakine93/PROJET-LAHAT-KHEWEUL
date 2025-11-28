import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemventePage } from './systemvente.page';

describe('SystemventePage', () => {
  let component: SystemventePage;
  let fixture: ComponentFixture<SystemventePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SystemventePage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SystemventePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
