import { Component, input } from '@angular/core';
import { ShipKind } from '../../data/game-data';

@Component({
  selector: 'app-ship-icon',
  templateUrl: './ship-icon.html',
  styleUrl: './ship-icon.css',
})
export class ShipIcon {
  readonly kind = input<ShipKind>('simples');
  readonly color = input('#39e7ff');
}
