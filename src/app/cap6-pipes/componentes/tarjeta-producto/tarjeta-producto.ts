// Componente hijo del capítulo 6.
// Reúne los temas date, currency y pipes personalizados en una tarjeta reusable.
import { Component, input } from '@angular/core';
import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import type { Producto } from '../../cap6-pipes';
import { DescuentoPipe } from '../../pipes/descuento-pipe';
import { ResumenPipe } from '../../pipes/resumen-pipe';

@Component({
  selector: 'app-tarjeta-producto',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, TitleCasePipe, DescuentoPipe, ResumenPipe],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css',
})
export class TarjetaProducto {
  producto = input.required<Producto>();
}
