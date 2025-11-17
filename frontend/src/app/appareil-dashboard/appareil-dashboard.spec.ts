import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppareilDashboard } from './appareil-dashboard';

describe('AppareilDashboard', () => {
  let component: AppareilDashboard;
  let fixture: ComponentFixture<AppareilDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppareilDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppareilDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
