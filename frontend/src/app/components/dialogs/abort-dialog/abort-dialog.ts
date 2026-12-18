import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-abort-dialog',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './abort-dialog.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './abort-dialog.scss'
})
export class AbortDialog {

}
