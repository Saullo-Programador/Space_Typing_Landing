import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkle: number;
  phase: number;
  speed: number;
  color: string;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

@Component({
  selector: 'app-starfield',
  template: '<canvas #canvas aria-hidden="true"></canvas>',
  styleUrl: './starfield.css',
})
export class Starfield {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  private ctx: CanvasRenderingContext2D | null = null;
  private stars: Star[] = [];
  private meteors: Meteor[] = [];
  private frameId = 0;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private lastTime = 0;
  private meteorTimer = 2600;
  private reducedMotion = false;

  constructor() {
    afterNextRender(() => this.init());
  }

  private init(): void {
    if (typeof CanvasRenderingContext2D === 'undefined') {
      return;
    }

    const canvas = this.canvasRef().nativeElement;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) {
      return;
    }

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => this.resize();
    window.addEventListener('resize', resize);

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(this.frameId);
    });

    this.resize();

    if (this.reducedMotion) {
      this.draw(0);
      return;
    }

    this.lastTime = performance.now();
    const frame = (now: number) => {
      const delta = Math.min(48, now - this.lastTime);
      this.lastTime = now;
      this.draw(delta);
      this.frameId = requestAnimationFrame(frame);
    };
    this.frameId = requestAnimationFrame(frame);
  }

  private resize(): void {
    const canvas = this.canvasRef().nativeElement;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = Math.floor(this.width * this.dpr);
    canvas.height = Math.floor(this.height * this.dpr);
    canvas.style.width = `${this.width}px`;
    canvas.style.height = `${this.height}px`;

    const count = Math.max(70, Math.min(190, Math.floor((this.width * this.height) / 13000)));
    const palette = ['#b9d8ff', '#e8f2ff', '#7df9ff', '#a78bfa', '#5b8cff'];
    this.stars = Array.from({ length: count }, () => {
      const layer = Math.random();
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 0.35 + layer * 1.35,
        alpha: 0.18 + Math.random() * 0.72,
        twinkle: 0.6 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        speed: 2 + layer * 10,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    this.draw(0);
  }

  private draw(delta: number): void {
    const ctx = this.ctx;
    if (!ctx) {
      return;
    }

    const dt = delta / 1000;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    const now = performance.now() / 1000;

    for (const star of this.stars) {
      if (!this.reducedMotion) {
        star.y += star.speed * dt;
        if (star.y > this.height + 4) {
          star.y = -4;
          star.x = Math.random() * this.width;
        }
      }
      const shimmer = this.reducedMotion
        ? 1
        : 0.72 + 0.28 * Math.sin(now * star.twinkle + star.phase);
      ctx.globalAlpha = Math.max(0, Math.min(1, star.alpha * shimmer));
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!this.reducedMotion) {
      this.meteorTimer -= delta;
      if (this.meteorTimer <= 0) {
        this.spawnMeteor();
        this.meteorTimer = 4200 + Math.random() * 5200;
      }
      this.updateMeteors(ctx, dt);
    }

    ctx.globalAlpha = 1;
  }

  private spawnMeteor(): void {
    const fromLeft = Math.random() > 0.5;
    const speed = 260 + Math.random() * 240;
    this.meteors.push({
      x: fromLeft ? -40 : this.width + 40,
      y: Math.random() * this.height * 0.45,
      vx: (fromLeft ? 1 : -1) * speed,
      vy: speed * (0.38 + Math.random() * 0.22),
      life: 0,
      maxLife: 0.9 + Math.random() * 0.5,
    });
  }

  private updateMeteors(ctx: CanvasRenderingContext2D, dt: number): void {
    ctx.lineCap = 'round';
    this.meteors = this.meteors.filter((meteor) => {
      meteor.life += dt;
      meteor.x += meteor.vx * dt;
      meteor.y += meteor.vy * dt;
      if (meteor.life > meteor.maxLife || meteor.y > this.height + 80) {
        return false;
      }

      const opacity = Math.sin((meteor.life / meteor.maxLife) * Math.PI) * 0.85;
      const tailX = meteor.x - meteor.vx * 0.09;
      const tailY = meteor.y - meteor.vy * 0.09;
      const gradient = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y);
      gradient.addColorStop(0, 'rgba(57, 231, 255, 0)');
      gradient.addColorStop(0.65, `rgba(125, 249, 255, ${opacity * 0.35})`);
      gradient.addColorStop(1, `rgba(232, 242, 255, ${opacity})`);

      ctx.globalAlpha = 1;
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(meteor.x, meteor.y);
      ctx.stroke();

      return true;
    });
  }
}
