// ============================================================
// COMPONENTE RAÍZ — app.ts
// Es el "tronco del árbol": todo lo demás cuelga de él.
// Contiene el menú de navegación y el <router-outlet> donde
// Angular pinta el componente de la ruta activa.
// ============================================================
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

// Definimos la forma de cada ítem del menú
interface MenuItem {
  ruta: string;      // path de la ruta
  titulo: string;    // texto visible en el menú
  descripcion: string; // subtítulo descriptivo
  icono: string;     // emoji representativo del capítulo
  color: string;     // color de acento para cada capítulo
}

@Component({
  selector: 'app-root',
  // Importamos RouterOutlet (el "hueco" donde se monta la ruta),
  // RouterLink (para los enlaces) y RouterLinkActive (para resaltar el activo)
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Signal con el estado del menú móvil (abierto/cerrado)
  menuAbierto = signal(false);

  // Lista de capítulos — cada uno es una ruta de la app
  capitulos = signal<MenuItem[]>([
    {
      ruta: '/cap1',
      titulo: 'Cap. 1 — CLI moderno',
      descripcion: 'Instalación, ng new, ng serve, ng build',
      icono: '⚡',
      color: '#dd0031',
    },
    {
      ruta: '/cap2',
      titulo: 'Cap. 2 — Componentes',
      descripcion: 'Standalone, template, estilos encapsulados',
      icono: '🧩',
      color: '#3178c6',
    },
    {
      ruta: '/cap3',
      titulo: 'Cap. 3 — Data Binding',
      descripcion: 'Interpolación, property, event, two-way',
      icono: '🔗',
      color: '#6c3fc5',
    },
    {
      ruta: '/cap4',
      titulo: 'Cap. 4 — Control Flow',
      descripcion: '@if, @for, @switch, @defer',
      icono: '🔀',
      color: '#008080',
    },
    {
      ruta: '/cap5',
      titulo: 'Cap. 5 — Directivas',
      descripcion: 'NgClass, NgStyle, directivas propias',
      icono: '🎨',
      color: '#e05c00',
    },
    {
      ruta: '/cap6',
      titulo: 'Cap. 6 — Pipes',
      descripcion: 'date, currency, pipes personalizados',
      icono: '🔧',
      color: '#b5007f',
    },
  ]);

  // Alterna la visibilidad del menú en dispositivos móviles
  toggleMenu() {
    this.menuAbierto.update(v => !v);
  }

  // Cierra el menú al hacer clic en un ítem (útil en móvil)
  cerrarMenu() {
    this.menuAbierto.set(false);
  }
}
