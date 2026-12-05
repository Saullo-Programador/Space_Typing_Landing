import { TestBed } from '@angular/core/testing';
import { Demo } from './demo';

describe('Demo', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Demo],
    }).compileComponents();
  });

  it('should destroy a ship when its word is typed', () => {
    const fixture = TestBed.createComponent(Demo);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.startGame();
    fixture.detectChanges();

    const targets = component.targets();
    const firstLetter = targets[0].norm[0];
    const target = targets
      .filter((item) => item.norm.startsWith(firstLetter))
      .sort((a, b) => b.progress - a.progress)[0];

    const input = fixture.nativeElement.querySelector('#demo-typing') as HTMLInputElement;
    input.value = target.word;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(component.destroyed()).toBe(1);
    expect(component.score()).toBeGreaterThan(0);
    expect(component.combo()).toBe(1);

    component.stopGame();
    fixture.destroy();
  });

  it('should reset the combo when a wrong letter is typed', () => {
    const fixture = TestBed.createComponent(Demo);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.startGame();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('#demo-typing') as HTMLInputElement;
    input.value = 'zzzzzz';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(component.errors()).toBeGreaterThan(0);
    expect(component.combo()).toBe(0);

    component.stopGame();
    fixture.destroy();
  });
});
