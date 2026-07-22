// ============================================================
// CAPÍTULO 6 — Pipes: transformar datos en la vista
// Demuestra pipes integrados (date, currency, uppercase, percent)
// y pipes personalizados (resumen, descuento).
// Reproduce el Proyecto 6 "vitrina-viva".
// ============================================================
import { Component, signal } from '@angular/core';
import {
  DatePipe, CurrencyPipe, UpperCasePipe,
  TitleCasePipe, DecimalPipe, PercentPipe,
} from '@angular/common';
// Pipes personalizados del Proyecto 6
import { ResumenPipe }   from './pipes/resumen-pipe';
import { DescuentoPipe } from './pipes/descuento-pipe';

// Interfaz del producto de la vitrina
interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;   // precio original en pesos
  rebaja: number;   // % de descuento
  llegada: Date;    // fecha de llegada al stock
}

@Component({
  selector: 'app-cap6-pipes',
  standalone: true,
  // Todos los pipes se declaran en imports[] — igual que componentes
  imports: [
    DatePipe, CurrencyPipe, UpperCasePipe,
    TitleCasePipe, DecimalPipe, PercentPipe,
    ResumenPipe, DescuentoPipe,
  ],
  templateUrl: './cap6-pipes.html',
  styleUrl: './cap6-pipes.css',
})
export class Cap6Pipes {

  // Fecha actual para las demos de DatePipe
  hoy     = signal(new Date());
  // Precio para las demos de CurrencyPipe
  precio  = signal(1849900);
  // Texto para las demos de UpperCase y TitleCase
  titulo  = signal('curso completo de angular');
  // Número para la demo de DecimalPipe
  pi      = signal(3.14159);
  // Fracción para PercentPipe (0.875 = 87.5%)
  avance  = signal(0.875);

  // Productos de la vitrina
  productos = signal<Producto[]>([
    {
      id: 1,
      nombre: 'laptop ultra x pro',
      descripcion: 'Procesador de última generación con pantalla OLED de 15 pulgadas y batería de 24 horas de duración real.',
      precio: 4999000,
      rebaja: 15,
      llegada: new Date(2026, 5, 10), // 10 de junio 2026
    },
    {
      id: 2,
      nombre: 'auriculares noise pro',
      descripcion: 'Cancelación de ruido activa premium. Conectividad Bluetooth 5.3 y sonido envolvente 360.',
      precio: 899000,
      rebaja: 25,
      llegada: new Date(2026, 6, 1),
    },
    {
      id: 3,
      nombre: 'monitor curvo 34',
      descripcion: 'Panel ultrawide 21:9 con resolución QHD y frecuencia de actualización de 165 Hz para gaming.',
      precio: 2450000,
      rebaja: 0,
      llegada: new Date(2026, 6, 15),
    },
  ]);
}
