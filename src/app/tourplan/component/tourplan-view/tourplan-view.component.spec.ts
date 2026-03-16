import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourplanViewComponent } from './tourplan-view.component';

describe('TourplanViewComponent', () => {
  let component: TourplanViewComponent;
  let fixture: ComponentFixture<TourplanViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourplanViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourplanViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
