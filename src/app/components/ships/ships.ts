import { Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { SHIPS } from '../../data/game-data';
import { ShipIcon } from '../ship-icon/ship-icon';

@Component({
  selector: 'app-ships',
  imports: [RevealDirective, ShipIcon],
  templateUrl: './ships.html',
  styleUrl: './ships.css',
})
export class Ships {
  readonly ships = SHIPS;
}
