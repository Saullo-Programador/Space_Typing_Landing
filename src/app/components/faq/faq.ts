import { Component, signal } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { FAQS } from '../../data/game-data';

@Component({
  selector: 'app-faq',
  imports: [RevealDirective],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  readonly faqs = FAQS;
  readonly openIndex = signal<number | null>(0);

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}
