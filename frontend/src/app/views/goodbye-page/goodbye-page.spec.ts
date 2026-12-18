import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoodbyePage } from './goodbye-page';

describe('GoodbyePage', () => {
  let component: GoodbyePage;
  let fixture: ComponentFixture<GoodbyePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoodbyePage],
      // Session navigates to its current step on creation; let any URL resolve.
      providers: [provideRouter([{ path: '**', children: [] }])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoodbyePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
