// ============================================================
// CAPÍTULO 3 — Templates y Data Binding
// Demuestra los 4 tipos de binding + referencias de template (#ref).
// Reproduce el Proyecto 3 "perfil-en-vivo" del libro.
// ============================================================
import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms'; // necesario para [(ngModel)]

@Component({
  selector: 'app-cap3-binding',
  standalone: true,
  // FormsModule provee la directiva ngModel para el two-way binding
  imports: [FormsModule],
  templateUrl: './cap3-binding.html',
  styleUrl: './cap3-binding.css',
})
export class Cap3Binding {

  // ── ESTADO (signals editables) ─────────────────────────
  nombre     = signal('Alex Rivera');
  profesion  = signal('Desarrollador/a Angular');
  color      = signal('#6a1b9a');
  disponible = signal(true);

  // Contador de aplausos (ejemplo de event binding)
  aplausos = signal(0);

  // ── ESTADO DERIVADO (computed) ─────────────────────────
  // computed() recalcula automáticamente cuando 'nombre' cambia.
  // Las iniciales se usan en la tarjeta de vista previa.
  iniciales = computed(() =>
    this.nombre()
      .split(' ')                   // divide en palabras
      .map(p => p[0] ?? '')         // toma la primera letra
      .join('')                     // une sin separador
      .toUpperCase()
      .slice(0, 2)                  // máximo 2 letras
  );

  // ── MÉTODOS ───────────────────────────────────────────
  // Alterna la disponibilidad (event binding con (click))
  alternarDisponibilidad() {
    // .update() calcula el nuevo valor a partir del anterior
    this.disponible.update(v => !v);
  }

  // Incrementa el contador de aplausos
  aplaudir() {
    this.aplausos.update(n => n + 1);
  }

  // Reinicia el contador a cero con .set()
  reiniciar() {
    this.aplausos.set(0);
  }

  // Recibe el color del input type="color" y actualiza la signal
  cambiarColor(evento: Event) {
    const input = evento.target as HTMLInputElement;
    this.color.set(input.value);
  }
}
