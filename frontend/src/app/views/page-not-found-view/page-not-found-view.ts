import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-page-not-found-view',
  imports: [],
  templateUrl: './page-not-found-view.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './page-not-found-view.scss'
})
export class PageNotFoundView implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
