import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Counter } from './counter';

@Component({
  imports: [Counter],
  template: `<span appCounter [from]="0" [countTo]="10" [duration]="0.03"></span>`,
  changeDetection: ChangeDetectionStrategy.Eager,
})
class TestHost {}

describe('Counter', () => {
  it('should create an instance and count up to the target value', async () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const span = fixture.debugElement.query(By.directive(Counter));
    expect(span.injector.get(Counter)).toBeTruthy();

    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(span.nativeElement.textContent).toBe('10');
  });
});
