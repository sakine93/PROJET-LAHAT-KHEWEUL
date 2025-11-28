import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeventePage } from './typevente.page';

describe('TypeventePage', () => {
  let component: TypeventePage;
  let fixture: ComponentFixture<TypeventePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TypeventePage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TypeventePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
