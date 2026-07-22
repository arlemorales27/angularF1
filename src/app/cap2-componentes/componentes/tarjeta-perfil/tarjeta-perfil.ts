// ============================================================
// COMPONENTE HIJO MEDIANO — TarjetaPerfil
// Proyecto 2 "tarjetas-perfil": compone Avatar + datos.
// Usa templateUrl (archivo externo) porque crece más que ~10 líneas.
// ============================================================
import { Component, input } from '@angular/core';
// Paso 1 (TypeScript): importamos la CLASE del hijo
import { Avatar } from '../avatar/avatar';

@Component({
  selector: 'app-tarjeta-perfil',
  standalone: true,
  // Paso 2 (Angular): declaramos el hijo en imports[] del padre.
  // Sin este import, verías "app-avatar is not a known element".
  imports: [Avatar],
  // Usamos archivo externo porque el template tiene más de 10 líneas
  templateUrl: './tarjeta-perfil.html',
  styleUrl: './tarjeta-perfil.css',
})
export class TarjetaPerfil {
  // Estas cuatro signals de entrada permiten personalizar
  // cada tarjeta desde el componente padre:
  // <app-tarjeta-perfil nombre="Ana" rol="Dev" emoji="🚀" color="#fde7ec" />
  nombre = input('Sin nombre');
  rol    = input('Colaborador/a');
  emoji  = input('😊');
  color  = input('#e3f0fc');
}
