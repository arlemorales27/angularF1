# Capítulo 6 — Pipes: transformar datos en la vista

**Semana:** 3 · **Ruta:** `/cap6`

## ¿De qué trata?

Un pipe (tubería) es una función de transformación que se aplica en el template con `|`. El dato original no se modifica — solo cambia lo que se muestra. Separa la lógica de negocio de la presentación.

## Pipes integrados imprescindibles

| Pipe | Ejemplo | Salida |
|---|---|---|
| `date` | `hoy \| date : 'fullDate'` | Wednesday, June 10, 2026 |
| `currency` | `1849900 \| currency : 'COP'` | $1,849,900.00 |
| `uppercase` | `'angular' \| uppercase` | ANGULAR |
| `titlecase` | `'hola mundo' \| titlecase` | Hola Mundo |
| `number` | `3.14159 \| number : '1.2-2'` | 3.14 |
| `percent` | `0.875 \| percent : '1.0-1'` | 87.5% |
| `async` | `observable$ \| async` | valor del stream |

## Pipes personalizados

Receta: clase + `@Pipe({ name: 'miPipe' })` + método `transform()`.

### `resumen` — recorta descripciones largas

```typescript
{{ descripcion() | resumen : 60 }}
```

### `descuento` — calcula precio con rebaja, encadenado con `currency`

```typescript
{{ precio | descuento : 25 | currency : 'COP' }}
```

## Proyecto del capítulo

**Proyecto 6 — «vitrina-viva»**: catálogo de tecnología con precios en COP, fechas en español y dos pipes personalizados encadenados.

## Archivos

```
cap6-pipes/
├── cap6-pipes.ts / .html / .css
├── componentes/
│   └── tarjeta-producto/ ← componente hijo con date, currency y pipes propios
├── pipes/
│   ├── resumen-pipe.ts    ← @Pipe pure (cachea el resultado)
│   └── descuento-pipe.ts  ← calcula y devuelve número (el formato lo da currency)
└── README.md
```

## Pipes puros vs. impuros

- **Pure (default):** Angular memoriza el resultado. Solo re-ejecuta `transform()` si la entrada cambia. Muy eficiente.
- **Impure (`pure: false`):** Se ejecuta en cada ciclo de detección de cambios. Costoso — úsalo solo cuando sea necesario.
