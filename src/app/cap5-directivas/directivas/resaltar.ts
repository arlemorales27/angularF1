// ============================================================
// DIRECTIVA DE ATRIBUTO — Resaltar
// Se "pega" a cualquier elemento con appResaltar.
// Al pasar el mouse, ilumina el elemento con un color configurable.
// Usa: ElementRef (elemento host), @HostListener (eventos), input().
// ============================================================
import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
} from '@angular/core';

@Directive({
  // El selector entre corchetes indica que se usa COMO ATRIBUTO:
  // <p appResaltar> o <div appResaltar [colorResaltado]="'#ffcc00'">
  selector: '[appResaltar]',
  standalone: true,
})
export class Resaltar {

  // inject() pide a Angular el ElementRef del elemento anfitrión.
  // Es la forma moderna de obtenerlo (vs. el parámetro del constructor).
  private el = inject(ElementRef);

  // input() hace que el color sea configurable desde el template:
  // <p appResaltar [colorResaltado]="'#ffcc00'">
  colorResaltado = input('#fff3b0');

  // @HostListener escucha eventos del elemento anfitrión.
  // 'mouseenter' = cuando el cursor entra al elemento.
  @HostListener('mouseenter')
  alEntrar() {
    this.pintar(this.colorResaltado());
  }

  // 'mouseleave' = cuando el cursor sale del elemento.
  @HostListener('mouseleave')
  alSalir() {
    // Vaciar el color restaura el fondo original
    this.pintar('');
  }

  // Método privado que aplica los estilos al elemento nativo del DOM
  private pintar(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
    this.el.nativeElement.style.transition = 'background 0.25s';
  }
}
