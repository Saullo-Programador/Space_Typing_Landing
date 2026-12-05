import { Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-how-to',
  imports: [RevealDirective],
  templateUrl: './how-to.html',
  styleUrl: './how-to.css',
})
export class HowTo {}
