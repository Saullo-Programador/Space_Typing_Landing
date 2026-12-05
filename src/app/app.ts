import { Component } from '@angular/core';
import { Demo } from './components/demo/demo';
import { Download } from './components/download/download';
import { Faq } from './components/faq/faq';
import { Features } from './components/features/features';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { HowTo } from './components/how-to/how-to';
import { Navbar } from './components/navbar/navbar';
import { Phases } from './components/phases/phases';
import { Ranking } from './components/ranking/ranking';
import { Ships } from './components/ships/ships';
import { Starfield } from './core/starfield';

@Component({
  selector: 'app-root',
  imports: [
    Starfield,
    Navbar,
    Hero,
    Features,
    Demo,
    HowTo,
    Ships,
    Phases,
    Ranking,
    Download,
    Faq,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
