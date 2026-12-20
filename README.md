# Lab 01 - Función auto invocada con zonas horarias

## Objetivo

Crear una **función auto invocada** (IIFE, *Immediately Invoked Function Expression*) que muestre por consola:

- La hora actual de **Lima**.
- Las horas actuales en **Los Ángeles**, **Madrid**, **New York** y **Buenos Aires**.

## Estructura

```
src/
└── index.js   ← único archivo en el que debes trabajar
```

## Ejecución

```bash
node src/index.js
```

## Criterios de evaluación

1. **Uso correcto del modo declarativo**: describe *qué* quieres obtener en lugar de *cómo* recorrerlo paso a paso. Por ejemplo, define una lista de ciudades y recórrela con métodos como `map` o `forEach`, evitando bucles imperativos y código repetido.
2. **Limpieza y claridad del código**: nombres descriptivos, funciones pequeñas, sin código muerto ni duplicado, formato consistente.

## Pista

Puedes usar `Intl.DateTimeFormat` o `Date.prototype.toLocaleTimeString` con la opción `timeZone`. Zonas horarias IANA útiles:

| Ciudad       | Zona horaria                     |
|--------------|----------------------------------|
| Lima         | `America/Lima`                   |
| Los Ángeles  | `America/Los_Angeles`            |
| Madrid       | `Europe/Madrid`                  |
| New York     | `America/New_York`               |
| Buenos Aires | `America/Argentina/Buenos_Aires` |
