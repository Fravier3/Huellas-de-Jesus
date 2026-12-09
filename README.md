# Huellas de Jesús

Mapa interactivo con 35 estampas en un solo recorrido, de Belén a la Ascensión. Incluye referencias bíblicas, un modo para explorar las regiones históricas y 35 Escenas del camino animadas y sin fondo al llegar a cada parada, aparte de las estampas del relato. Las divisiones dibujadas son referencias de orientación, no fronteras arqueológicas exactas.

## Desarrollo

La aplicación estática está en `dist/`. No hay servidor, base de datos ni compilación obligatoria. Para abrirla localmente:

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Abre `http://127.0.0.1:8765/`. El modo sin conexión se activa bajo HTTPS en el sitio publicado. Los descubrimientos se guardan localmente en cada navegador, por dominio.

```sh
node tests/orden-biblico.cjs
node tests/mapa-contexto.cjs
node tests/mini-escenas.cjs
node tests/movimientos-y-orilla.cjs
node tests/pages-pwa.cjs
```

## Publicación

En Settings → Pages, selecciona GitHub Actions. Los cambios en `main` prueban y publican `dist/` con `.github/workflows/pages.yml`. Los recursos y la PWA usan rutas relativas para funcionar en el subdirectorio del repositorio.

Los enlaces a la Biblia de la Conferencia Episcopal Española y a las fuentes históricas están en la app. La cartografía de Natural Earth se usa como base geográfica; no sustituye las fuentes históricas. La licencia de la fuente IBM Plex está en `dist/ibm-plex-license.txt`.
