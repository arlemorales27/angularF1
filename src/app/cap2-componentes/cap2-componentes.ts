// ============================================================
// CAPÍTULO 2 — Componentes standalone
// Demuestra: @Component, standalone, template inline vs externo,
// estilos encapsulados y composición padre-hijo.
// ============================================================
import { Component, signal } from '@angular/core';
// Importamos los hijos para usarlos en el template
import { TarjetaPerfil } from './componentes/tarjeta-perfil/tarjeta-perfil';

// Interfaz que describe la forma de cada persona del equipo
interface Persona {
  nombre: string;
  rol: string;
  emoji: string;
  color: string;
}

@Component({
  selector: 'app-cap2-componentes',
  standalone: true,
  // TarjetaPerfil se declara aquí → el template puede usar <app-tarjeta-perfil>
  imports: [TarjetaPerfil],
  templateUrl: './cap2-componentes.html',
  styleUrl: './cap2-componentes.css',
})
export class Cap2Componentes {

  // Signal con el equipo. En el template usamos @for para iterar.
  equipo = signal<Persona[]>([
    { nombre: 'Carla Ruiz',   rol: 'Frontend Lead', emoji: '🚀', color: '#fde7ec' },
    { nombre: 'Luis Mora',    rol: 'UX Designer',   emoji: '🎨', color: '#e3f0fc' },
    { nombre: 'Sofía Peña',   rol: 'QA Engineer',   emoji: '🔍', color: '#e6f4ea' },
    { nombre: 'Diego Torres', rol: 'Backend Dev',   emoji: '⚙️', color: '#fff3e0' },
  ]);

  // Signal que controla qué modo de encapsulación muestra el ejemplo
  modoEncapsulacion = signal<'Emulated' | 'ShadowDom' | 'None'>('Emulated');

  // Cambia el modo de encapsulación seleccionado
  seleccionarModo(modo: 'Emulated' | 'ShadowDom' | 'None') {
    this.modoEncapsulacion.set(modo);
  }
}
