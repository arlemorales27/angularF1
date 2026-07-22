// ============================================================
// CAPÍTULO 4 — Control Flow moderno
// Demuestra @if, @else if, @else, @for, @switch, @defer.
// Reproduce el Proyecto 4 "mision-diaria" del libro.
// ============================================================
import { Component, signal, computed } from '@angular/core';
// Estadísticas se importa para usarlo dentro de @defer
import { Estadisticas } from './componentes/estadisticas/estadisticas';

// Interfaz que modela una tarea
interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
  prioridad: 'alta' | 'media' | 'baja'; // tipo literal: solo estos valores son válidos
}

// Tipo para el filtro activo
type Filtro = 'todas' | 'pendientes' | 'completadas';

@Component({
  selector: 'app-cap4-control-flow',
  standalone: true,
  // Estadísticas se importa porque el template lo usa dentro de @defer
  imports: [Estadisticas],
  templateUrl: './cap4-control-flow.html',
  styleUrl: './cap4-control-flow.css',
})
export class Cap4ControlFlow {

  // ── ESTADO ─────────────────────────────────────────────
  // Array de tareas guardado en una signal
  tareas = signal<Tarea[]>([
    { id: 1, titulo: 'Repasar @for y track',       completada: true,  prioridad: 'alta'  },
    { id: 2, titulo: 'Construir la lista de tareas', completada: false, prioridad: 'alta'  },
    { id: 3, titulo: 'Probar @defer en el build',    completada: false, prioridad: 'media' },
  ]);

  // Filtro activo (por defecto muestra todas)
  filtro = signal<Filtro>('todas');

  // Control para el contador interno de IDs
  private siguienteId = 4;

  // ── COMPUTED ───────────────────────────────────────────
  // Lista que cambia solo cuando cambian las tareas O el filtro
  visibles = computed(() => {
    const f = this.filtro();
    return this.tareas().filter(t =>
      f === 'todas'       ? true :
      f === 'pendientes'  ? !t.completada :
                            t.completada
    );
  });

  // Cantidad de tareas pendientes (para el mensaje de ánimo)
  pendientes = computed(() =>
    this.tareas().filter(t => !t.completada).length
  );

  // ── MÉTODOS ───────────────────────────────────────────
  // Agrega una nueva tarea a la lista (inmutabilidad: crea un array nuevo)
  agregar(titulo: string) {
    const limpio = titulo.trim();
    if (!limpio) return; // no agrega si está vacío
    // .update() recibe el array anterior y devuelve uno nuevo con el elemento añadido
    this.tareas.update(lista => [
      ...lista,
      { id: this.siguienteId++, titulo: limpio, completada: false, prioridad: 'media' },
    ]);
  }

  // Alterna el estado completada/pendiente de una tarea
  alternar(id: number) {
    // .map() devuelve un nuevo array sin mutar el original
    this.tareas.update(lista =>
      lista.map(t => t.id === id ? { ...t, completada: !t.completada } : t)
    );
  }

  // Elimina una tarea por su id
  eliminar(id: number) {
    this.tareas.update(lista => lista.filter(t => t.id !== id));
  }
}
