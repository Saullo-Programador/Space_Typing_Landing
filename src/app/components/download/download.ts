import { Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { EXE_SHA256, EXE_SIZE_LABEL } from '../../data/exe-info';
import { ShipIcon } from '../ship-icon/ship-icon';

@Component({
  selector: 'app-download',
  imports: [RevealDirective, ShipIcon],
  templateUrl: './download.html',
  styleUrl: './download.css',
})
export class Download {
  readonly exeHash = EXE_SHA256;
  readonly exeSize = EXE_SIZE_LABEL;
}
