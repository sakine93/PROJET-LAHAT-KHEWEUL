import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MenutekPage } from './menutek.page';

describe('MenutekPage', () => {
  let component: MenutekPage;
  let fixture: ComponentFixture<MenutekPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MenutekPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MenutekPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
