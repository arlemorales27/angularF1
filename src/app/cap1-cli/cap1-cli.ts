// ============================================================
// CAPÍTULO 1 — Entorno y CLI moderno
// Tema: instalación, ng new, ng serve, ng build, ng generate.
// Este componente es la "pantalla de bienvenida" del libro:
// demuestra signals básicas y el ciclo crear→servir→compilar.
// ============================================================
import { Component, signal, computed } from '@angular/core';

// Tipo que describe un comando del Angular CLI
interface ComandoCLI {
  comando: string;    // ej: "ng serve --open"
  descripcion: string; // qué hace
  icono: string;      // emoji visual
}

@Component({
  selector: 'app-cap1-cli',
  // standalone: true es el default en Angular 19+, lo ponemos explícito
  standalone: true,
  imports: [],
  templateUrl: './cap1-cli.html',
  styleUrl: './cap1-cli.css',
})
export class Cap1Cli {

  // ── SIGNALS (señales reactivas) ─────────────────────────
  // signal() crea un valor reactivo: cuando cambia, Angular
  // actualiza SOLO las partes del template que lo leen.

  // Nombre editable por el usuario
  nombre = signal('Estudiante Angular');

  // Versión de Angular que muestra la app
  version = signal(22);

  // Lema ingresado por el usuario (reto del libro)
  lema = signal('Aprendiendo Angular 22');

  // ── COMPUTED (señal derivada) ──────────────────────────
  // computed() calcula su valor a partir de otras signals.
  // Se recalcula automáticamente cuando 'nombre' cambia.
  nombreEnMayusculas = computed(() => this.nombre().toUpperCase());

  // ── DATOS ESTÁTICOS ───────────────────────────────────
  // Los tres comandos que el libro enseña en la sección 1.3
  comandos = signal<ComandoCLI[]>([
    {
      comando: 'ng serve --open',
      descripcion: 'Levanta el servidor de desarrollo con recarga automática.',
      icono: '▶️',
    },
    {
      comando: 'ng build',
      descripcion: 'Compila, minifica y optimiza para producción en dist/.',
      icono: '📦',
    },
    {
      comando: 'ng generate component nombre',
      descripcion: 'Genera un nuevo componente con todos sus archivos.',
      icono: '🎯',
    },
  ]);

  // ── MÉTODOS ───────────────────────────────────────────
  // actualizarNombre() — lee el valor del input y lo guarda en la signal.
  // Se llama desde el template con (input)="actualizarNombre($event)".
  actualizarNombre(evento: Event) {
    // Casteamos EventTarget a HTMLInputElement para acceder a .value
    const input = evento.target as HTMLInputElement;
    this.nombre.set(input.value);
  }

  // actualizarLema() — igual que arriba pero para el campo lema
  actualizarLema(evento: Event) {
    const input = evento.target as HTMLInputElement;
    this.lema.set(input.value);
  }
}
