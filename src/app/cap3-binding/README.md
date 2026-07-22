# Capítulo 3 — Templates y Data Binding

**Semana:** 2 · **Ruta:** `/cap3`

## ¿De qué trata?

Data binding es el "puente" entre tus datos en TypeScript y lo que el usuario ve. Este capítulo cubre los 4 tipos de binding y las referencias de template.

## Los 4 tipos de binding

| Sintaxis | Nombre | Dirección | Ejemplo |
|---|---|---|---|
| `{{ valor }}` | Interpolación | Clase → Vista | `{{ nombre() }}` |
| `[prop]="valor"` | Property binding | Clase → Vista | `[disabled]="!valido()"` |
| `(evento)="fn()"` | Event binding | Vista → Clase | `(click)="guardar()"` |
| `[(ngModel)]="v"` | Two-way binding | Clase ⇌ Vista | `[(ngModel)]="nombre"` |
| `#ref` | Referencia de template | — | `<input #caja>` → `caja.value` |

## Proyecto del capítulo

**Proyecto 3 — «perfil-en-vivo»**: editor de tarjeta de presentación en tiempo real. Todo lo que escribes se refleja en la vista previa al instante.

## Archivos

```
cap3-binding/
├── cap3-binding.ts    ← signals: nombre, profesion, color, disponible, aplausos
│                         computed: iniciales
├── cap3-binding.html  ← todos los tipos de binding en un solo template
├── cap3-binding.css
└── README.md
```

## Nota: [(ngModel)] necesita FormsModule

Para usar `[(ngModel)]` debes importar `FormsModule` de `@angular/forms` en el array `imports` del componente. Sin él verás: *"Can't bind to ngModel"*.
