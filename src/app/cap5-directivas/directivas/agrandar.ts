// ============================================================
// DIRECTIVA DE ATRIBUTO — Agrandar
// Escucha el doble clic y agranda/restaura el elemento.
// Demuestra que las directivas también pueden tener estado interno.
// ============================================================
import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  signal,
  input,
} from '@angular/core';

@Directive({
  // Uso: <article appAgrandar> o <article appAgrandar [escala]="1.2">
  selector: '[appAgrandar]',
  standalone: true,
})
export class Agrandar {

  private el = inject(ElementRef);

  // Las directivas también pueden tener estado interno con signals
  private grande = signal(false);

  // Input configurable: factor de escala al agrandar
  escala = input(1.15);

  // 'dblclick' = doble clic sobre el elemento
  @HostListener('dblclick')
  alternar() {
    // Alterna el estado con update()
    this.grande.update(v => !v);

    const e = this.el.nativeElement as HTMLElement;
    // Aplica o quita el escalado con transform de CSS
    e.style.transform  = this.grande() ? `scale(${this.escala()})` : '';
    e.style.zIndex     = this.grande() ? '10' : '';
    e.style.transition = 'transform 0.25s ease';
  }
}
