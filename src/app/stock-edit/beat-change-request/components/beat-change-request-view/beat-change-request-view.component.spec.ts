import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeatChangeRequestViewComponent } from './beat-change-request-view.component';

describe('BeatChangeRequestViewComponent', () => {
  let component: BeatChangeRequestViewComponent;
  let fixture: ComponentFixture<BeatChangeRequestViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BeatChangeRequestViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeatChangeRequestViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
