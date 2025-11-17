import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Appareil } from './appareil';

describe('Appareil', () => {
  let component: Appareil;
  let fixture: ComponentFixture<Appareil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Appareil]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Appareil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
