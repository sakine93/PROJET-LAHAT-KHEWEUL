import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BijouxetatComponent } from './bijouxetat.component';

describe('BijouxetatComponent', () => {
  let component: BijouxetatComponent;
  let fixture: ComponentFixture<BijouxetatComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BijouxetatComponent ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BijouxetatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
