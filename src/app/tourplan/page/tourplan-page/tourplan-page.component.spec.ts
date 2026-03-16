import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourplanPageComponent } from './tourplan-page.component';

describe('TourplanPageComponent', () => {
  let component: TourplanPageComponent;
  let fixture: ComponentFixture<TourplanPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourplanPageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourplanPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
