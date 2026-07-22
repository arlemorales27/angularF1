// ============================================================
// PIPE PERSONALIZADO — descuento
// Calcula el precio final aplicando un % de rebaja.
// Devuelve un número (sin formato); el formato lo aplica "currency".
// Uso: {{ precio() | descuento : 25 | currency : 'COP' }}
// ============================================================
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'descuento',
  standalone: true,
})
export class DescuentoPipe implements PipeTransform {
  // precio: precio original
  // porcentaje: rebaja como número (0–100), default 0%
  transform(precio: number, porcentaje = 0): number {
    // Math.min/max aseguran que el porcentaje esté entre 0 y 100
    const p = Math.min(Math.max(porcentaje, 0), 100);
    // Devuelve el precio multiplicado por el factor de descuento
    return precio * (1 - p / 100);
  }
}
