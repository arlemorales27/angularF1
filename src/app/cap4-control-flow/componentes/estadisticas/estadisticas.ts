// ============================================================
// COMPONENTE DIFERIDO — Estadísticas
// Se carga con @defer (on interaction) del Proyecto 4.
// Muestra una barra de progreso con los datos de las tareas.
// ============================================================
import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [],
  templateUrl: './estadisticas.html',
  styleUrl: './estadisticas.css',
})
export class Estadisticas {
  // Recibe los totales desde el componente padre vía input()
  total  = input(0);  // total de tareas
  hechas = input(0);  // tareas completadas

  // Calcula el porcentaje de forma derivada
  porcentaje = computed(() =>
    this.total() === 0
      ? 0
      : Math.round((this.hechas() / this.total()) * 100)
  );
}
