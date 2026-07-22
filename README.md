# Angular 22 · Fundamentos — Fase 1

Proyecto de estudio basado en el libro **"Angular 22 — Fundamentos modernos, de cero a componentes"** (Fase 1, Semanas 1–3).

## Cómo ejecutar

```bash
cd fundamentos-angular22
npm install
ng serve --open
```

La app abre en `http://localhost:4200`.

## Capítulos incluidos

| Ruta | Capítulo | Tema | Proyecto del libro |
|---|---|---|---|
| `/cap1` | Cap. 1 — CLI moderno | `ng new`, `ng serve`, `signal()` | hola-angular |
| `/cap2` | Cap. 2 — Componentes | Standalone, `input()`, encapsulación | tarjetas-perfil |
| `/cap3` | Cap. 3 — Data Binding | Interpolación, property, event, two-way | perfil-en-vivo |
| `/cap4` | Cap. 4 — Control Flow | `@if`, `@for`, `@switch`, `@defer` | misión-diaria |
| `/cap5` | Cap. 5 — Directivas | NgClass, NgStyle, directivas propias | estudio-de-notas |
| `/cap6` | Cap. 6 — Pipes | date, currency, pipes personalizados | vitrina-viva |

## Características técnicas

- **Angular 22** — 100% standalone & zoneless
- **Lazy loading** por capítulo (`loadComponent` en las rutas)
- **Código comentado** línea a línea para facilitar el aprendizaje
- **README** por capítulo explicando conceptos y archivos
- **Menú lateral** con indicadores de semana y navegación activa

## Árbol de archivos principales

```
src/app/
├── app.ts / app.html / app.css     ← menú lateral + router-outlet
├── app.routes.ts                   ← rutas lazy de los 6 capítulos
├── cap1-cli/                       ← signals, computed, CLI
├── cap2-componentes/               ← @Component, input(), composición
├── cap3-binding/                   ← 4 tipos de binding + #ref
├── cap4-control-flow/              ← @if, @for, @switch, @defer
├── cap5-directivas/                ← NgClass, NgStyle, @Directive
└── cap6-pipes/                     ← pipes integrados + personalizados
```
