# Capítulo 4 — Control Flow moderno

**Semana:** 2–3 · **Ruta:** `/cap4`

## ¿De qué trata?

Angular 17+ incorporó un control flow nativo integrado al lenguaje de templates, reemplazando las directivas estructurales con asterisco (`*ngIf`, `*ngFor`, `*ngSwitch`).

## Sintaxis moderna vs. legado

| Legado | Moderno (v22) | Ventaja |
|---|---|---|
| `*ngIf="x"` + `<ng-template #otro>` | `@if (x) { } @else { }` | Else natural, sin plantillas fantasma |
| `*ngFor="let i of lista; trackBy: fn"` | `@for (i of lista; track i.id) { }` | `track` obligatorio = rendimiento por defecto |
| `[ngSwitch]` + `*ngSwitchCase` | `@switch (v) { @case ('a') { } }` | Una sola sintaxis |
| — | `@defer (on interaction) { }` | Lazy loading en el template |

## Proyecto del capítulo

**Proyecto 4 — «misión-diaria»**: lista de tareas con agregar/completar/eliminar, filtros por estado, mensaje de ánimo condicional y panel de estadísticas con carga diferida.

## Archivos

```
cap4-control-flow/
├── cap4-control-flow.ts    ← signals: tareas, filtro | computed: visibles, pendientes
├── cap4-control-flow.html  ← @if, @for, @switch, @defer, @empty, @placeholder
├── cap4-control-flow.css
├── componentes/
│   └── estadisticas/       ← se carga solo con @defer on interaction
└── README.md
```

## Inmutabilidad con signals

Las signals detectan cambios comparando **referencias**. Por eso nunca usamos `.push()` ni mutamos objetos directamente — siempre creamos arrays y objetos nuevos con spread `[...lista, nuevo]`.
