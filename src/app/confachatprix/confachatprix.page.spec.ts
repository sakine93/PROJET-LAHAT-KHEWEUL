import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfachatprixPage } from './confachatprix.page';

describe('ConfachatprixPage', () => {
  let component: ConfachatprixPage;
  let fixture: ComponentFixture<ConfachatprixPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConfachatprixPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfachatprixPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
