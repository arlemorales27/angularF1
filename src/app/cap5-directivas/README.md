# Capítulo 5 — Directivas integradas y personalizadas

**Semana:** 3 · **Ruta:** `/cap5`

## ¿De qué trata?

Una directiva es una clase que añade comportamiento a un elemento del DOM. Los componentes son directivas con template propio. Las **directivas de atributo** se "pegan" a elementos existentes sin traer HTML propio.

## Tipos de directiva

| Tipo | ¿Tiene template? | Ejemplos |
|---|---|---|
| Componente | Sí | `app-tarjeta`, `app-root` |
| Directiva de atributo | No | `NgClass`, `NgStyle`, las tuyas |
| Directiva estructural | No | `*ngIf`, `*ngFor` (legado) |

## Conceptos clave

| Concepto | Descripción |
|---|---|
| `NgClass` | Aplica varias clases según un objeto `{ clase: booleano }` |
| `NgStyle` | Aplica varios estilos calculados según un objeto `{ propiedad: valor }` |
| `@Directive` | Decorador que convierte una clase en directiva de atributo |
| `ElementRef` | Referencia al elemento DOM anfitrión (vía `inject()`) |
| `@HostListener` | Escucha eventos del elemento anfitrión (click, mouseenter...) |
| `input()` | Hace la directiva configurable desde el template |

## Proyecto del capítulo

**Proyecto 5 — «estudio-de-notas»**: muro de notas adhesivas. NgClass decide el color, NgStyle aplica la rotación, `appResaltar` ilumina al hover y `appAgrandar` escala con doble clic.

## Archivos

```
cap5-directivas/
├── cap5-directivas.ts / .html / .css
├── directivas/
│   ├── resaltar.ts    ← ElementRef + @HostListener mouseenter/mouseleave + input(color)
│   └── agrandar.ts    ← ElementRef + @HostListener dblclick + signal interna
└── README.md
```

## Regla práctica

- Una clase condicional → `[class.nombre]="condicion"`
- Tres o más clases → `NgClass`
- Un estilo dinámico → `[style.propiedad]="valor"`
- Varios estilos dinámicos → `NgStyle`
