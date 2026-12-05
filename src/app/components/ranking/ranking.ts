import { Component, computed, signal } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { RANKING, RankingEntry } from '../../data/game-data';

type RankingMode = 'score' | 'progress';

@Component({
  selector: 'app-ranking',
  imports: [RevealDirective],
  templateUrl: './ranking.html',
  styleUrl: './ranking.css',
})
export class Ranking {
  readonly mode = signal<RankingMode>('score');
  readonly entries = RANKING;

  readonly sorted = computed<RankingEntry[]>(() => {
    const list = [...this.entries];
    if (this.mode() === 'progress') {
      return list.sort((a, b) => b.phase - a.phase || b.score - a.score);
    }
    return list.sort((a, b) => b.score - a.score);
  });

  readonly leader = computed(() => this.sorted()[0]);

  setMode(mode: RankingMode): void {
    this.mode.set(mode);
  }

  formatScore(value: number): string {
    return new Intl.NumberFormat('pt-BR').format(value);
  }
}
