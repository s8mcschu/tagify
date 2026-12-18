import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-points-and-badges-tutorial',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './tutorial.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './tutorial.scss'
})
export class Tutorial {

}
