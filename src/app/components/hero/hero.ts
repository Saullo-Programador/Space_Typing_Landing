import { Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { ShipIcon } from '../ship-icon/ship-icon';

@Component({
  selector: 'app-hero',
  imports: [RevealDirective, ShipIcon],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {}
