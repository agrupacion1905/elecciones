# Agrupación 1905

Sitio estático de información y campaña de la **Agrupación 1905** para las elecciones del **jueves 10 de diciembre de 2026**.

- Repositorio: `agrupacion1905/elecciones`
- Sitio: <https://agrupacion1905.github.io/elecciones/>
- Instagram: [@lista_1905](https://instagram.com/lista_1905)

## Contenido

El sitio presenta la identidad de la agrupación, el mensaje de unidad y solidaridad, los ejes programáticos, las alianzas sindicales y el llamado a votar. No tiene backend, API, base de datos ni formularios.

## Estructura

```
docs/                  Sitio publicado por GitHub Pages
  index.html
  .nojekyll
  robots.txt
  sitemap.xml
  assets/
    css/styles.css
    js/main.js
    fonts/
    img/
media-src/             Material original (videos, capturas, logo)
agent.md               Mensaje base de campaña
```

Solo se publica la carpeta `docs/`. Los archivos de `media-src/` quedan como respaldo y no se sirven en el sitio.

## Vista local

```bash
python3 -m http.server 8765 --directory docs
```

Abrir <http://localhost:8765/>.

## Publicación en GitHub Pages

1. Ir a **Settings → Pages** del repositorio.
2. En **Build and deployment**, elegir **Deploy from a branch**.
3. Seleccionar branch **main** y carpeta **/docs**.
4. Guardar y esperar a que GitHub Pages publique el sitio.

La URL final es <https://agrupacion1905.github.io/elecciones/>.

## Actualización de contenido

- Los textos principales están en `docs/index.html`.
- Los estilos y la identidad visual están en `docs/assets/css/styles.css`.
- Las imágenes publicadas están en `docs/assets/img/`.
- El QR de Instagram se genera una sola vez y se guarda como SVG; no requiere API.
- Si se reemplazan imágenes, mantener los mismos nombres o actualizar las rutas en `index.html`.

## Redes

El único enlace externo del sitio es Instagram. El QR se muestra solo en escritorio; en móvil se ofrece el enlace directo.
