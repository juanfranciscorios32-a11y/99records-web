# 99 Records — sitio web

Sitio estático del sello 99 Records, en HTML, CSS y JavaScript sin dependencias. Se publica con GitHub Pages.

## Estructura
- `index.html`: secciones del sitio (inicio, lanzamientos, artistas, el sello, demos, newsletter, contacto).
- `css/styles.css`: estilos.
- `js/data.js`: todo el contenido editable (lanzamientos, artistas, equipo, redes, formularios).
- `js/main.js`: arma las secciones a partir de `data.js` y maneja los formularios.

## Cómo sumar un lanzamiento
Agregá un objeto al principio de `releases` en `js/data.js` y subí el arte a `img/`.

## Ver el sitio en tu compu
Como usa módulos de JavaScript, abrilo con un servidor local:
```
python3 -m http.server 8000
```
y entrá a http://localhost:8000
