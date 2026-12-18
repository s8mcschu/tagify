import { Component, ChangeDetectionStrategy, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GameElementHost } from './game-element-host';

@Component({
  imports: [GameElementHost],
  template: `<ng-template appGameElementHost></ng-template>`,
  changeDetection: ChangeDetectionStrategy.Eager,
})
class TestHost {
  readonly host = viewChild.required(GameElementHost);
}

describe('GameElementHost', () => {
  it('should create an instance with a ViewContainerRef', () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const directive = fixture.componentInstance.host();
    expect(directive).toBeTruthy();
    expect(directive.viewContainerRef).toBeTruthy();
  });
});
