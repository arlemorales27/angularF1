# Capítulo 1 — Entorno y CLI moderno

**Semana:** 1 · **Ruta:** `/cap1`

## ¿De qué trata?

Este capítulo enseña a instalar y usar el Angular CLI 22 para crear, servir y compilar una aplicación desde cero.

## Conceptos clave

| Concepto | Descripción |
|---|---|
| `signal()` | Valor reactivo — cuando cambia, Angular actualiza solo la parte del template que lo lee |
| `computed()` | Señal derivada — se recalcula automáticamente cuando sus dependencias cambian |
| `ng new` | Crea un proyecto standalone y zoneless por defecto en Angular 22 |
| `ng serve` | Levanta el servidor de desarrollo con recarga automática |
| `ng build` | Compila y optimiza para producción en la carpeta `dist/` |
| `ng generate` | Crea componentes, servicios, pipes y directivas con la estructura correcta |

## Proyecto del capítulo

**Proyecto 1 — «hola-angular»**: pantalla de bienvenida que muestra tu nombre (editable) y la versión de Angular usando signals.

## Archivos del componente

```
cap1-cli/
├── cap1-cli.ts       ← lógica: signals nombre, version, lema y computed
├── cap1-cli.html     ← template: interpolación {{ }}, property y event binding
├── cap1-cli.css      ← estilos encapsulados
└── README.md
```

## Cómo probar

1. Navega a `/cap1` en la app.
2. Edita el campo "Tu nombre" y observa cómo el h2 se actualiza sin recargar.
3. Observa cómo `nombreEnMayusculas` (computed) también cambia solo.
