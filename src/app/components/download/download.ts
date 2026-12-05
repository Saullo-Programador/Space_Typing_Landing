import { Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { ShipIcon } from '../ship-icon/ship-icon';

@Component({
  selector: 'app-download',
  imports: [RevealDirective, ShipIcon],
  templateUrl: './download.html',
  styleUrl: './download.css',
})
export class Download {}
