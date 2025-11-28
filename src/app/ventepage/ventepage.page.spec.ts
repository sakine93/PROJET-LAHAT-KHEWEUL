import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VentepagePage } from './ventepage.page';

describe('VentepagePage', () => {
  let component: VentepagePage;
  let fixture: ComponentFixture<VentepagePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VentepagePage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VentepagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
