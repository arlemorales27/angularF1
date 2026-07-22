// ============================================================
// PIPE PERSONALIZADO — resumen
// Recorta un texto largo y añade "…" al final.
// Uso en template: {{ descripcion() | resumen }}
//             o:  {{ descripcion() | resumen : 80 }}
// ============================================================
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  // 'name' es cómo se invoca en el template: {{ valor | resumen }}
  name: 'resumen',
  // standalone: true → no necesita NgModule
  standalone: true,
  // pure: true (default) → Angular cachea el resultado.
  // Solo recalcula si la ENTRADA cambia. Muy eficiente.
})
export class ResumenPipe implements PipeTransform {
  // transform() recibe el valor de la izquierda del pipe y los parámetros opcionales.
  // {{ texto | resumen : 60 }} → texto="...", maximo=60
  transform(texto: string, maximo = 60): string {
    if (!texto) return '';                       // guarda contra nulos
    if (texto.length <= maximo) return texto;    // ya cabe: no hace nada
    return texto.slice(0, maximo).trimEnd() + '…'; // corta y añade puntos
  }
}
