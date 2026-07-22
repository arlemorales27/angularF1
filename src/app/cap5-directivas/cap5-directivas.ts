// ============================================================
// CAPÍTULO 5 — Directivas integradas y personalizadas
// Demuestra NgClass, NgStyle y las directivas appResaltar/appAgrandar.
// Reproduce el Proyecto 5 "estudio-de-notas".
// ============================================================
import { Component, signal } from '@angular/core';
// NgClass y NgStyle son directivas integradas de @angular/common
import { NgClass, NgStyle } from '@angular/common';
// Nuestras directivas personalizadas
import { Resaltar } from './directivas/resaltar';
import { Agrandar } from './directivas/agrandar';

// Tipo de categoría de nota — solo estos tres valores son válidos
type Categoria = 'idea' | 'urgente' | 'personal';

// Interfaz de una nota adhesiva
interface Nota {
  id: number;
  texto: string;
  categoria: Categoria;
  rotacion: number; // grados para el efecto sticky
}

@Component({
  selector: 'app-cap5-directivas',
  standalone: true,
  // Importamos todo lo necesario para el template
  imports: [NgClass, NgStyle, Resaltar, Agrandar],
  templateUrl: './cap5-directivas.html',
  styleUrl: './cap5-directivas.css',
})
export class Cap5Directivas {

  // ── NOTAS DEL MURO ─────────────────────────────────────
  notas = signal<Nota[]>([
    { id: 1, texto: 'Practicar directivas',          categoria: 'urgente',  rotacion: -2 },
    { id: 2, texto: 'Idea: app de recetas',           categoria: 'idea',     rotacion: 1.5 },
    { id: 3, texto: 'Llamar a la abuela',             categoria: 'personal', rotacion: -1 },
    { id: 4, texto: 'Repasar NgClass vs [class.x]',  categoria: 'idea',     rotacion: 2 },
  ]);

  // ── DEMO NgClass ───────────────────────────────────────
  // Controles para la demo de la caja de alerta
  tipoAlerta  = signal<'error' | 'exito'>('exito');
  urgente     = signal(false);
  mensajeAlerta = signal('Operación completada');

  // Alterna el tipo de alerta
  cambiarTipo() {
    this.tipoAlerta.update(t => t === 'error' ? 'exito' : 'error');
  }

  // ── DEMO NgStyle ──────────────────────────────────────
  // Controles para la demo de estilos calculados
  colorFondo = signal('#6a1b9a');
  tamano     = signal(16);
  activo     = signal(true);
}
