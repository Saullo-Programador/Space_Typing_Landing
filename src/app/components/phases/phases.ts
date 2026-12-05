import { Component, computed, signal } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { PHASES } from '../../data/game-data';

@Component({
  selector: 'app-phases',
  imports: [RevealDirective],
  templateUrl: './phases.html',
  styleUrl: './phases.css',
})
export class Phases {
  readonly phases = PHASES;
  readonly selected = signal(0);
  readonly phase = computed(() => this.phases[this.selected()]);
  readonly progress = computed(() => ((this.selected() + 1) / this.phases.length) * 100);
  readonly difficulty = computed(() => this.selected() + 1);

  select(index: number): void {
    this.selected.set(index);
  }
}
