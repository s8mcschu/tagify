import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoundCalibrationView } from './sound-calibration-view';

describe('SoundCalibrationView', () => {
  let component: SoundCalibrationView;
  let fixture: ComponentFixture<SoundCalibrationView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoundCalibrationView],
      // Session navigates to its current step on creation; let any URL resolve.
      providers: [provideRouter([{ path: '**', children: [] }])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoundCalibrationView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
