# The Forgotten Study

Esta es la versión integrada de tu proyecto. Conserva el sistema original de bienvenida, navegación, colección, catálogo, ventana de inspección y guardado local, pero ahora utiliza los fondos y objetos de tu carpeta.

## Cómo abrirlo
1. Extrae la carpeta `Forgotten Studio` en tu computadora.
2. Abre esa carpeta en Visual Studio Code.
3. Abre `index.html` con Live Server.
4. Entra al estudio y prueba los botones de navegación y los objetos ilustrados.

## Archivos
- `fondos/`: los tres fondos de habitación (biblioteca, estudio y balcón).
- `objetos/`: los PNG transparentes que aparecen como objetos interactivos.
- `index.html`, `style.css`, `main.js`: estructura, estilos y lógica.

## Posiciones de objetos
En `main.js`, cada habitación tiene una lista `hotspots`. Cada objeto tiene:
- `x`: posición horizontal en porcentaje (0 = izquierda, 100 = derecha).
- `y`: posición vertical en porcentaje (0 = arriba, 100 = abajo).
- `width`: ancho del objeto en porcentaje del escenario.
- `image`: ruta a su PNG.

Puedes cambiar esos porcentajes para acomodar los objetos a tu gusto. No cambies los nombres de archivo si no actualizas también la ruta en `main.js`.

## Añadir más objetos
1. Coloca el PNG transparente dentro de `objetos/`.
2. Añade una entrada para el objeto en el arreglo `artifacts` de `main.js`.
3. Añade su posición y ruta en `hotspots` de la habitación correspondiente.
Usa un `id` único en ambos lugares.

## Guardado
El progreso se guarda localmente en el navegador con la clave `forgottenStudySave`. Si quieres empezar de cero, abre la consola del navegador y ejecuta:

```js
localStorage.removeItem("forgottenStudySave");
location.reload();
```

Los fondos originales son de 2048 x 1536 px (relación 4:3), por eso el escenario conserva esa proporción.
