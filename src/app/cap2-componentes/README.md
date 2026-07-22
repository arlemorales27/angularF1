# Capítulo 2 — Componentes standalone

**Semana:** 1–2 · **Ruta:** `/cap2`

## ¿De qué trata?

Un componente es la unidad básica de Angular: empaqueta estructura HTML, apariencia CSS y comportamiento TypeScript bajo un nombre reutilizable. Este capítulo enseña a crearlos, componerlos y encapsular sus estilos.

## Conceptos clave

| Concepto | Descripción |
|---|---|
| `@Component` | Decorador que convierte una clase TypeScript en un componente Angular |
| `standalone: true` | El componente no necesita NgModule (default desde Angular 19) |
| `imports: []` | Lista de componentes, directivas y pipes que usa **este** template |
| `input()` | Crea una propiedad que el padre puede configurar: `<app-avatar emoji="🚀">` |
| `templateUrl` vs `template` | Archivo externo (vistas grandes) vs inline (piezas pequeñas < 10 líneas) |
| `ViewEncapsulation` | Controla si los estilos se escapan del componente (Emulated, ShadowDom, None) |

## Proyecto del capítulo

**Proyecto 2 — «tarjetas-perfil»**: galería del equipo con composición de 3 niveles: `App → TarjetaPerfil → Avatar`.

## Árbol de componentes

```
Cap2Componentes (padre, archivos externos)
└── TarjetaPerfil (hijo mediano, archivos externos)
    └── Avatar (hijo pequeño, template inline)
```

## Archivos

```
cap2-componentes/
├── cap2-componentes.ts / .html / .css   ← página principal
├── componentes/
│   ├── avatar/avatar.ts                 ← template inline, input(emoji, color)
│   └── tarjeta-perfil/                  ← templateUrl, importa Avatar
└── README.md
```

## Los DOS imports (error clásico)

Para usar un componente hijo necesitas DOS pasos:
1. **Import TypeScript** (arriba del archivo): `import { Avatar } from './avatar/avatar'`
2. **Array `imports` del decorador**: `@Component({ imports: [Avatar] })`

Sin el paso 2 verás: *"app-avatar is not a known element"*.
