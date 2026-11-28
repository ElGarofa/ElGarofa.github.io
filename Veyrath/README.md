# VEYRATH — Web oficial v3, versión 0.9.13

Sitio estático de VEYRATH. Muestra la versión 0.9.13 del juego (Windows, Linux, macOS y Android), sus dos años de desarrollo y la próxima meta: sumar un montón de líneas de diálogo. Regla de los textos: no revelar dónde estás, por qué llegaste ni el origen.

## Cómo probar

1. Descargá o cloná la carpeta completa, conservando todas las subcarpetas.
2. Desde esta carpeta ejecutá `python -m http.server 8000` y entrá a `http://localhost:8000/` con Chrome, Edge o Firefox actualizado. También podés abrir `index.html` directamente; algunos navegadores restringen las texturas 3D al abrir archivos locales.
3. En **Bestiario**, buscá una especie, abrí su ficha y elegí «Explorar en 3D». Arrastrá para girar y usá la rueda del mouse para acercar.
4. El sitio no usa librerías de CDN: funciona sin conexión una vez descargado.
5. En **Videos**, filtrá por fauna, mundo o gentes y oficios. Al abrir un corto aparecen los controles, anterior/siguiente y el crédito musical cuando corresponde. Escape cierra el reproductor y detiene la descarga.

## Lo que incluye el sitio

- Portada con años de desarrollo y versión vigente.
- **Veyrath en cifras**: 500 dinosaurios en los datos, 30.000 NPC, 6 idiomas, 80 ciudades y pueblos, 18 temas por habitante y 329 modelos 3D, con el recorrido del desarrollo.
- **Gentes y vínculos**: el mundo social de 30.000 habitantes, sus 18 temas de conversación y la tarjeta de la **próxima meta** (líneas de diálogo nuevas, todavía no incluidas en el juego).
- **Videos**: doce cortos de la entrega, con miniaturas, duración y reproducción bajo demanda. Las copias web usan H.264/AAC; los originales permanecen en `Entrega_0.9.13/videos/`.
- Atlas con zoom, sistemas, roadmap con filtros (metas, jugable hoy, en desarrollo, experimental, más adelante), bestiario 3D, galería, descargas, guía y controles, bitácora, preguntas frecuentes y enlaces a Discord e Itch.io.

## Dónde actualizar

- `data/site-content.js`:
  - `version`: se copia sola al encabezado, la portada, las descargas y el pie;
  - `developmentStart` (`AAAA-MM`): la web calcula los años de desarrollo;
  - `roadmap`, `news` (bitácora), `gallery` y enlaces.
- `data/bestiary.js` — fichas y grupos de las 329 criaturas.
- `assets/models/` — vistas 3D optimizadas para navegador (no son FBX ni modelos originales de desarrollo).
- `assets/thumbs/` — 329 miniaturas de los modelos reales.
- `data/inventario_modelos.csv` — inventario actualizado, con los créditos de cada modelo base.
- `data/videos.js` y `assets/videos/` — títulos, categorías, créditos, MP4 y portadas de los cortos.
- `assets/images/` — capturas, mapa ilustrado y las dos capturas de la interfaz social (`12_registro_gentes.webp`, `13_conversacion.webp`).
- `css/` y `js/` — diseño e interacciones. `v3.css` y `v3.js` agregan las cifras, la sección de gentes, la meta y los contadores.

## Importante

- Los 500 dinosaurios corresponden a los datos del juego e incluyen pterosaurios y reptiles marinos; sus modelos se suman por etapas.
- Los 30.000 NPC existen como registros persistentes; en pantalla aparecen los que están cerca del jugador.
- El mapa es una recreación artística aceptada por el creador, no una cartografía exacta del juego. Sus marcadores tienen nombres provisionales.
- El visor usa WebGL. Si tu equipo lo tiene deshabilitado, el catálogo, las miniaturas y el resto de la web siguen funcionando.
- Los archivos de modelos están en una carpeta pública para que el navegador pueda leerlos. Revisá las licencias antes de publicarlos, especialmente si hay recursos de terceros.
- La web no incluye servidor, panel privado, base de datos, comentarios ni subida de builds. La descarga del juego se gestiona desde https://elgarofa.itch.io/veyrath.

## Recursos del sitio

- Discord oficial: https://discord.gg/x9DaFD35H
- Itch.io: https://elgarofa.itch.io/veyrath
