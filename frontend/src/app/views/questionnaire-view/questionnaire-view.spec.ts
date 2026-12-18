import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionnaireView } from './questionnaire-view';

describe('QuestionnaireView', () => {
  let component: QuestionnaireView;
  let fixture: ComponentFixture<QuestionnaireView>;

  beforeEach(async () => {
    // jsdom lacks ResizeObserver, which survey-angular-ui uses for scroll/layout.
    vi.stubGlobal('ResizeObserver', class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });

    await TestBed.configureTestingModule({
      imports: [QuestionnaireView],
      // Session navigates to its current step on creation; let any URL resolve.
      providers: [provideRouter([{ path: '**', children: [] }])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestionnaireView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
