import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MespointsPage } from './mespoints.page';

describe('MespointsPage', () => {
  let component: MespointsPage;
  let fixture: ComponentFixture<MespointsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MespointsPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MespointsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
