import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AutoFocus } from './auto-focus';

@Component({
  imports: [AutoFocus],
  template: `<input appAutoFocus />`,
  changeDetection: ChangeDetectionStrategy.Eager,
})
class TestHost {}

describe('AutoFocus', () => {
  it('should create an instance and focus its host element', () => {
    const fixture = TestBed.createComponent(TestHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    const input = fixture.debugElement.query(By.directive(AutoFocus));
    expect(input.injector.get(AutoFocus)).toBeTruthy();
    expect(document.activeElement).toBe(input.nativeElement);

    fixture.nativeElement.remove();
  });
});
