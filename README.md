# Angular Signals para Estudiantes

Material didactico en Angular (standalone + routing) con ejemplos basicos de:

- `signal()`
- `computed()`
- `effect()`

Este proyecto fue creado para apoyar la guia ubicada en:

- `../documento_apoyo/Angular_Signals_Guia_Didactica.docx`

Esta implementacion toma los ejemplos base de la guia y los simplifica al maximo para clase.

## 1. Objetivo del proyecto

Explicar el uso de Signals en Angular de forma visual y practica, con menu por ejercicio.

Cada vista muestra una idea puntual:

1. Estado reactivo simple con `signal()`.
2. Estado reactivo con objetos e inmutabilidad.
3. Valores derivados con `computed()`.
4. Efectos secundarios con `effect()` (logger).
5. Sincronizacion con APIs del navegador (`localStorage` + clase CSS global).

## 2. Versiones y stack

- Angular CLI: `21.1.5`
- Angular: `21.x`
- Node.js recomendado: `>= 20` (en este entorno se uso Node `22.17.0`)
- Arquitectura: standalone components + lazy loading por rutas

## 3. Como ejecutar

Desde la carpeta del proyecto:

```bash
cd signal-estudiantes
npm install
ng serve
```

Abrir:

- `http://localhost:4200`

Build de verificacion:

```bash
ng build
```

Pruebas unitarias:

```bash
ng test
```

## 4. Estructura principal

```text
src/
  app/
    app.ts
    app.html
    app.css
    app.routes.ts
    pages/
      inicio/
    ejercicios/
      signal-contador/
      signal-objeto/
      computed-calculadora/
      effect-logger/
      effect-tema/
  styles.css
```

## 5. Navegacion

La app tiene:

- Sidebar con menu de ejercicios.
- Ruta inicial (`/`) con instrucciones.
- Rutas lazy por ejercicio:
  - `/ejercicios/signal-contador`
  - `/ejercicios/signal-objeto`
  - `/ejercicios/computed-calculadora`
  - `/ejercicios/effect-logger`
  - `/ejercicios/effect-tema`

## 6. Resumen pedagogico por ejercicio

### Ejercicio 1: `signal()` contador

Archivo:

- `src/app/ejercicios/signal-contador/signal-contador.ts`

Que aprende el estudiante:

- Crear un signal: `count = signal(0)`.
- Leer valor con `count()`.
- Escribir con `update()` y `set()`.

Relacion con la guia:

- Se basa en "Ejemplo 1: Contador simple" de la seccion de `signal()`.

### Ejercicio 2: `signal()` con objeto

Archivo:

- `src/app/ejercicios/signal-objeto/signal-objeto.ts`

Que aprende el estudiante:

- Usar `signal<Usuario>(...)`.
- Actualizar sin mutar:
  - Correcto: `update(u => ({ ...u, rol: nuevoRol }))`
  - Incorrecto: `usuario().rol = 'editor'`

Relacion con la guia:

- Se basa en "Ejemplo 2: Signal con objetos".

### Ejercicio 3: `computed()` calculadora

Archivo:

- `src/app/ejercicios/computed-calculadora/computed-calculadora.ts`

Signals fuente:

- `precio`
- `cantidad`
- `impuesto`

Computeds derivados:

- `subtotal`
- `total`
- `descuento`
- `totalConDescuento`

Que aprende el estudiante:

- `computed()` recalcula automaticamente cuando cambian dependencias.
- No hay suscripciones manuales.
- Logica derivada declarativa y legible.

Relacion con la guia:

- Basado en la sintaxis basica de `computed()` (subtotal/total/descuento).

### Ejercicio 4: `effect()` logger

Archivo:

- `src/app/ejercicios/effect-logger/effect-logger.ts`

Que aprende el estudiante:

- `effect()` ejecuta acciones cuando cambian signals usados dentro del efecto.
- Uso correcto para side effects:
  - `console.log(...)`
  - registrar historial visual

Relacion con la guia:

- Se basa en "Ejemplo 1: Logging de cambios".

### Ejercicio 5: `effect()` + localStorage

Archivo:

- `src/app/ejercicios/effect-tema/effect-tema.ts`

Que aprende el estudiante:

- Sincronizar un estado reactivo con APIs externas al sistema de Angular:
  - `localStorage`
  - `document.body.classList`
- Inicializar estado leyendo persistencia previa.

Relacion con la guia:

- Se basa en "Ejemplo 2: Sincronizacion con localStorage".

## 7. Conceptos clave para explicar en clase

## `signal()`

- Es estado reactivo de lectura y escritura.
- Se lee como funcion: `miSignal()`.
- Se actualiza con:
  - `set(nuevoValor)`
  - `update(valorAnterior => nuevoValor)`

## `computed()`

- Es un valor derivado de solo lectura.
- Debe ser una funcion pura.
- Tiene cache y recalculo por dependencia.

## `effect()`

- No devuelve valores para template.
- Se usa para efectos secundarios.
- Casos tipicos:
  - log
  - sincronizacion con navegador
  - integracion con librerias externas

## 8. Errores comunes (para estudiantes)

1. Olvidar parentesis al leer signals:
   - Mal: `{{ count }}`
   - Bien: `{{ count() }}`
2. Mutar objetos/arrays directamente dentro de un signal.
3. Usar `effect()` para propagar estado derivado que deberia ser `computed()`.
4. No validar conversion de strings a number en inputs numericos.

## 9. Sugerencia de dinamica de clase

1. Abrir Ejercicio 1 y explicar lectura/escritura.
2. Pasar a Ejercicio 2 y reforzar inmutabilidad.
3. En Ejercicio 3, cambiar valores y preguntar que depende de que.
4. En Ejercicio 4, abrir consola y mostrar `effect()` en tiempo real.
5. En Ejercicio 5, recargar pagina y comprobar persistencia del tema.

## 10. Posibles ampliaciones

- Agregar ejemplo de lista (`signal<T[]>` + `@for`).
- Agregar `computed()` de filtros en colecciones.
- Agregar ejemplo de `untracked()` en `effect()`.
- Integrar Signals con servicios compartidos.

## 11. Notas de mantenimiento

- Todos los componentes son standalone.
- Las rutas usan `loadComponent` (lazy loading).
- El estilo es intencionalmente simple para uso docente.
- Si se agrega un nuevo ejercicio:
  1. Crear componente standalone.
  2. Agregar ruta en `app.routes.ts`.
  3. Agregar item en el menu (`app.ts`).

---

Si quieres, en un siguiente paso se puede agregar una segunda version del material con ejercicios intermedios (listas, filtros, `untracked()`, cleanup con `onCleanup`, e interoperabilidad Signals + RxJS).
