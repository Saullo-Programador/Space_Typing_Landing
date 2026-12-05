import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ShipKind } from '../../data/game-data';
import { RevealDirective } from '../../core/reveal.directive';
import { ShipIcon } from '../ship-icon/ship-icon';

interface WordEntry {
  word: string;
  kind: ShipKind;
  color: string;
  bonus: number;
}

interface DemoTarget {
  id: number;
  slot: number;
  word: string;
  norm: string;
  kind: ShipKind;
  color: string;
  points: number;
  progress: number;
  speed: number;
  x: number;
  hit: boolean;
}

const WORD_POOL: WordEntry[] = [
  { word: 'sol', kind: 'simples', color: '#39e7ff', bonus: 0 },
  { word: 'lua', kind: 'simples', color: '#39e7ff', bonus: 0 },
  { word: 'marte', kind: 'simples', color: '#39e7ff', bonus: 0 },
  { word: 'nave', kind: 'simples', color: '#39e7ff', bonus: 0 },
  { word: 'raio', kind: 'simples', color: '#39e7ff', bonus: 0 },
  { word: 'laser', kind: 'simples', color: '#39e7ff', bonus: 0 },
  { word: 'cometa', kind: 'resistente', color: '#5b8cff', bonus: 20 },
  { word: 'estrela', kind: 'resistente', color: '#5b8cff', bonus: 20 },
  { word: 'planeta', kind: 'resistente', color: '#5b8cff', bonus: 20 },
  { word: 'asteroide', kind: 'resistente', color: '#5b8cff', bonus: 20 },
  { word: 'nebulosa', kind: 'resistente', color: '#5b8cff', bonus: 20 },
  { word: 'foguete', kind: 'resistente', color: '#5b8cff', bonus: 20 },
  { word: 'piloto', kind: 'media', color: '#a78bfa', bonus: 30 },
  { word: 'módulo', kind: 'media', color: '#a78bfa', bonus: 30 },
  { word: 'sensor', kind: 'media', color: '#a78bfa', bonus: 30 },
  { word: 'antena', kind: 'media', color: '#a78bfa', bonus: 30 },
  { word: 'reator', kind: 'media', color: '#a78bfa', bonus: 30 },
  { word: 'turbo', kind: 'media', color: '#a78bfa', bonus: 30 },
  { word: 'órbita', kind: 'dificil', color: '#fbbf24', bonus: 50 },
  { word: 'galáxia', kind: 'dificil', color: '#fbbf24', bonus: 50 },
  { word: 'energia', kind: 'dificil', color: '#fbbf24', bonus: 50 },
  { word: 'estelar', kind: 'dificil', color: '#fbbf24', bonus: 50 },
  { word: 'missão', kind: 'dificil', color: '#fbbf24', bonus: 50 },
  { word: 'comando', kind: 'dificil', color: '#fbbf24', bonus: 50 },
  { word: 'sistema', kind: 'avancada', color: '#fb7185', bonus: 80 },
  { word: 'satélite', kind: 'avancada', color: '#fb7185', bonus: 80 },
  { word: 'gravidade', kind: 'avancada', color: '#fb7185', bonus: 80 },
  { word: 'telescópio', kind: 'avancada', color: '#fb7185', bonus: 80 },
  { word: 'constelação', kind: 'avancada', color: '#fb7185', bonus: 80 },
  { word: 'velocidade', kind: 'avancada', color: '#fb7185', bonus: 80 },
  { word: 'vazio', kind: 'fragmento', color: '#4ade80', bonus: 0 },
  { word: 'salto', kind: 'fragmento', color: '#4ade80', bonus: 0 },
  { word: 'carga', kind: 'fragmento', color: '#4ade80', bonus: 0 },
  { word: 'dobra', kind: 'fragmento', color: '#4ade80', bonus: 0 },
  { word: 'motor', kind: 'fragmento', color: '#4ade80', bonus: 0 },
  { word: 'escudo', kind: 'fragmento', color: '#4ade80', bonus: 0 },
  { word: 'cosmos', kind: 'fragmento', color: '#4ade80', bonus: 0 },
  { word: 'cinturão', kind: 'fragmento', color: '#4ade80', bonus: 0 },
];

const SLOT_X = [17, 47, 77];
const SPEED_RANGE: Record<ShipKind, [number, number]> = {
  simples: [0.05, 0.064],
  resistente: [0.045, 0.058],
  media: [0.042, 0.055],
  dificil: [0.04, 0.052],
  avancada: [0.036, 0.048],
  fragmento: [0.055, 0.072],
};

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

@Component({
  selector: 'app-demo',
  imports: [RevealDirective, ShipIcon],
  templateUrl: './demo.html',
  styleUrl: './demo.css',
})
export class Demo {
  private readonly destroyRef = inject(DestroyRef);
  private readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('typeInput');
  private readonly timeouts = new Set<number>();

  private intervalId: number | null = null;
  private nextId = 4;

  readonly running = signal(false);
  readonly targets = signal<DemoTarget[]>([]);
  readonly typed = signal('');
  readonly activeId = signal<number | null>(null);
  readonly score = signal(0);
  readonly combo = signal(0);
  readonly bestCombo = signal(0);
  readonly lives = signal(3);
  readonly destroyed = signal(0);
  readonly correctChars = signal(0);
  readonly errors = signal(0);
  readonly elapsed = signal(0);
  readonly flash = signal<'ok' | 'error' | null>(null);
  readonly announcement = signal('');

  readonly scoreLabel = computed(() =>
    new Intl.NumberFormat('pt-BR').format(this.score()),
  );

  readonly precision = computed(() => {
    const total = this.correctChars() + this.errors();
    return total === 0 ? 100 : Math.round((this.correctChars() / total) * 100);
  });

  readonly ppm = computed(() => {
    const minutes = this.elapsed() / 60;
    return minutes < 0.03 ? 0 : Math.round(this.destroyed() / minutes);
  });

  readonly activeTarget = computed(
    () => this.targets().find((target) => target.id === this.activeId()) ?? null,
  );

  readonly activeY = computed(() => {
    const target = this.activeTarget();
    return target ? 9 + target.progress * 30 : 82;
  });

  readonly lifeSlots = computed(() =>
    Array.from({ length: 3 }, (_, index) => index < this.lives()),
  );

  constructor() {
    this.targets.set(this.freshWave());
    this.destroyRef.onDestroy(() => this.clearTimers());
  }

  startGame(): void {
    this.clearTimers();
    this.score.set(0);
    this.combo.set(0);
    this.bestCombo.set(0);
    this.lives.set(3);
    this.destroyed.set(0);
    this.correctChars.set(0);
    this.errors.set(0);
    this.elapsed.set(0);
    this.typed.set('');
    this.activeId.set(null);
    this.flash.set(null);
    this.targets.set(this.freshWave());
    this.running.set(true);
    this.announcement.set('Treino iniciado. Digite a palavra de uma nave para destruí-la.');

    this.intervalId = window.setInterval(() => this.tick(), 120);
    this.later(() => this.inputRef()?.nativeElement.focus(), 80);
  }

  stopGame(gameOver = false): void {
    if (!this.running()) {
      return;
    }
    this.clearTimers();
    this.running.set(false);
    this.activeId.set(null);
    this.typed.set('');
    this.flash.set(null);
    const input = this.inputRef()?.nativeElement;
    if (input) {
      input.value = '';
      input.blur();
    }
    this.announcement.set(
      gameOver
        ? `Treino encerrado com ${this.destroyed()} naves destruídas e ${this.score()} pontos.`
        : 'Treino encerrado.',
    );
  }

  focusInput(): void {
    if (!this.running()) {
      return;
    }
    this.inputRef()?.nativeElement.focus();
  }

  handleInput(event: Event): void {
    if (!this.running()) {
      return;
    }

    const input = event.target as HTMLInputElement;
    const raw = input.value;
    const norm = normalize(raw);
    const previous = normalize(this.typed());

    if (!norm) {
      this.typed.set('');
      this.activeId.set(null);
      return;
    }

    let target = this.targets().find(
      (candidate) => candidate.id === this.activeId() && !candidate.hit,
    );
    let added = Math.max(1, norm.length - previous.length);

    if (!target) {
      const candidates = this.targets()
        .filter((candidate) => !candidate.hit && candidate.norm.startsWith(norm[0]))
        .sort((a, b) => b.progress - a.progress);
      target = candidates[0];

      if (!target) {
        this.registerError(norm, previous, input);
        return;
      }

      this.activeId.set(target.id);
      added = norm.length;
    }

    if (!target.norm.startsWith(norm)) {
      this.registerError(norm, previous, input);
      return;
    }

    this.typed.set(raw);

    if (norm === target.norm) {
      this.destroyTarget(target, added);
    } else {
      this.correctChars.update((value) => value + added);
    }
  }

  typedPart(target: DemoTarget): string {
    if (target.id !== this.activeId()) {
      return '';
    }
    return target.word.slice(0, Math.min(this.typed().length, target.word.length));
  }

  restPart(target: DemoTarget): string {
    if (target.id !== this.activeId()) {
      return target.word;
    }
    return target.word.slice(Math.min(this.typed().length, target.word.length));
  }

  private tick(): void {
    if (!this.running()) {
      return;
    }

    this.elapsed.update((value) => value + 0.12);

    const next: DemoTarget[] = [];
    let impactId: number | undefined;

    for (const target of this.targets()) {
      if (target.hit || impactId !== undefined) {
        next.push(target);
        continue;
      }

      const progress = target.progress + target.speed * 0.12;
      if (progress >= 1) {
        impactId = target.id;
        next.push({ ...target, progress: 1, hit: true });
      } else {
        next.push({ ...target, progress });
      }
    }

    this.targets.set(next);

    if (impactId !== undefined) {
      this.onImpact(impactId);
    }
  }

  private onImpact(id: number): void {
    this.lives.update((value) => Math.max(0, value - 1));
    this.combo.set(0);
    this.activeId.set(null);
    this.typed.set('');
    const input = this.inputRef()?.nativeElement;
    if (input) {
      input.value = '';
    }
    this.flash.set('error');
    this.later(() => this.flash.set(null), 420);

    if (this.lives() <= 0) {
      this.stopGame(true);
      return;
    }

    this.announcement.set('Uma nave inimiga atingiu sua posição. Você perdeu uma vida.');
    this.later(() => this.respawn(id), 560);
  }

  private destroyTarget(target: DemoTarget, added: number): void {
    this.correctChars.update((value) => value + added);
    this.typed.set('');
    this.activeId.set(null);

    const input = this.inputRef()?.nativeElement;
    if (input) {
      input.value = '';
    }

    const nextCombo = this.combo() + 1;
    this.combo.set(nextCombo);
    this.bestCombo.update((value) => Math.max(value, nextCombo));

    const multiplier = 1 + Math.floor((nextCombo - 1) / 3) * 0.5;
    const gained = Math.round(target.points * multiplier);
    this.score.update((value) => value + gained);
    this.destroyed.update((value) => value + 1);

    this.flash.set('ok');
    this.later(() => this.flash.set(null), 280);
    this.announcement.set(`${target.word} destruída. ${gained} pontos. Combo ${nextCombo}.`);

    this.targets.update((list) =>
      list.map((item) => (item.id === target.id ? { ...item, hit: true } : item)),
    );
    this.later(() => this.respawn(target.id), 440);
  }

  private registerError(norm: string, previous: string, input: HTMLInputElement): void {
    const added = Math.max(1, norm.length - previous.length);
    this.errors.update((value) => value + added);
    this.combo.set(0);
    this.activeId.set(null);
    this.typed.set('');
    input.value = '';
    this.flash.set('error');
    this.later(() => this.flash.set(null), 320);
    this.announcement.set('Letra incorreta. O combo foi reiniciado.');
  }

  private respawn(id: number): void {
    if (!this.running()) {
      return;
    }

    const current = this.targets();
    const old = current.find((target) => target.id === id);
    if (!old) {
      return;
    }

    const used = new Set(
      current.filter((target) => target.id !== id && !target.hit).map((target) => target.norm),
    );
    const replacement = this.createTarget(id, old.slot, used);
    this.targets.update((list) =>
      list.map((target) => (target.id === id ? replacement : target)),
    );
  }

  private freshWave(): DemoTarget[] {
    const used = new Set<string>();
    return [0, 1, 2].map((slot) => {
      const target = this.createTarget(this.nextId++, slot, used);
      used.add(target.norm);
      return target;
    });
  }

  private createTarget(id: number, slot: number, used: Set<string>): DemoTarget {
    const available = WORD_POOL.filter((entry) => !used.has(normalize(entry.word)));
    const pool = available.length > 0 ? available : WORD_POOL;
    const entry = pool[Math.floor(Math.random() * pool.length)];
    const [minSpeed, maxSpeed] = SPEED_RANGE[entry.kind];

    return {
      id,
      slot,
      word: entry.word,
      norm: normalize(entry.word),
      kind: entry.kind,
      color: entry.color,
      points: entry.word.length * 10 + entry.bonus,
      progress: Math.random() * 0.04,
      speed: minSpeed + Math.random() * (maxSpeed - minSpeed),
      x: SLOT_X[slot] + (Math.random() * 6 - 3),
      hit: false,
    };
  }

  private later(callback: () => void, delay: number): void {
    const id = window.setTimeout(() => {
      this.timeouts.delete(id);
      callback();
    }, delay);
    this.timeouts.add(id);
  }

  private clearTimers(): void {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    for (const id of this.timeouts) {
      window.clearTimeout(id);
    }
    this.timeouts.clear();
  }
}
