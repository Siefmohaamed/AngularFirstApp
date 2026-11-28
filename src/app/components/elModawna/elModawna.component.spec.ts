/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ElModawnaComponent } from './elModawna.component';

describe('ElModawnaComponent', () => {
  let component: ElModawnaComponent;
  let fixture: ComponentFixture<ElModawnaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ElModawnaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ElModawnaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
