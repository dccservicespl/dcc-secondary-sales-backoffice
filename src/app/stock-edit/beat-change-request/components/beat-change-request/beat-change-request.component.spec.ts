import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeatChangeRequestComponent } from './beat-change-request.component';

describe('BeatChangeRequestComponent', () => {
  let component: BeatChangeRequestComponent;
  let fixture: ComponentFixture<BeatChangeRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BeatChangeRequestComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeatChangeRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
