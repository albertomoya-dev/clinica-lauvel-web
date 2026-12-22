# Clínica LAUVEL — Web corporativa

Web corporativa de **Clínica LAUVEL**, centro multidisciplinar de **Logopedia, Psicología, Pedagogía y Fisioterapia** (bebés, niños, adolescentes y adultos).

## Fuente de verdad (OBLIGATORIO leer antes de tocar contenido o diseño)

- `docs/specs/especificaciones-finales-lauvel.md` — contenidos, arquitectura y adaptaciones propias de LAUVEL. **Manda sobre todo.**
- `docs/specs/especificaciones-referencia-monro.md` — sistema de diseño, componentes y estructura de referencia (la web que se replica en estilo).
- Capturas de la web de referencia: `C:\Users\Timonlia\Downloads\especificaciones_web_referencia_clinamonro\screenshots\`

## Reglas de oro

1. **Todo texto visible sale del spec LAUVEL** o se deriva directamente de él. Prohibido inventar copy, tratamientos o claims.
2. **Datos pendientes del cliente** (§15 del spec LAUVEL): viven centralizados en `src/data/site.ts` con valores `PENDIENTE_*`. Nunca rellenar con datos ficticios que parezcan reales (teléfonos, direcciones, nombres de equipo, reseñas).
3. **Diseño = sistema del spec de referencia §2** (colores, tipografías, botones, componentes). No introducir colores o estilos ajenos al sistema.
4. Idioma de toda la UI y el contenido: **español (es-ES)**, `lang="es"`.
5. Fuentes e iconos **autohospedados** (nada de Google Fonts CDN — RGPD).

## Stack

- **Astro 5** (SSG estático) + **TypeScript strict**
- **Tailwind CSS v4** vía `@tailwindcss/vite`; tokens de diseño en `src/styles/global.css` (`@theme`)
- Fuentes: `@fontsource/dm-sans` (cuerpo/eyebrow/botones) + `@fontsource/baloo-2` (display/titulares; sustituta libre de Aloevera Display)
- Carrusel testimonios: **JS vanilla con scroll-snap** (sin dependencias)
- Formulario: **Web3Forms** (`PUBLIC_WEB3FORMS_KEY` en `.env`; ya configurada)
- Reserva online: widget oficial de **Doctoralia** en `BookingSection.astro` (home y contacto). Se carga sola al acercarse a la sección (IntersectionObserver con 400px de margen): quien no baja hasta ella no contacta con Doctoralia. Comprobado en diciembre de 2026: no instala cookies ni usa almacenamiento, pero contacta con `platform.docplanner.com`, `widgets.doctoralia.es`, `js.sentry-cdn.com` y un píxel en S3; la política de cookies lo explica y hay que actualizarla si eso cambia. La CSP de `vercel.json` permite `platform.docplanner.com` (script) y `widgets.doctoralia.es` (iframe); cualquier embed nuevo de terceros necesita su dominio ahí
- SEO: `@astrojs/sitemap`, metas/OG en `src/components/seo/`, JSON-LD `MedicalClinic`
- Sin framework JS de islas: interactividad con **JS vanilla en `<script>`** de componentes Astro

## Comandos

```bash
npm run dev       # desarrollo
npm run build     # build estático en dist/
npm run preview   # preview del build
npm run check     # astro check (tipos)
```

## Design tokens (spec referencia §2)

| Token | Valor | Uso |
|---|---|---|
| `accent` | `#49523B` | botones, enlaces, iconos, títulos de tarjetas de tratamiento, subrayado activo |
| `accent-hover` | `#3A442E` | hover de botones/enlaces con fondo de acento |
| `gold` | `#B59A55` | detalles decorativos y hover en superficies oscuras (eyebrows usan `accent`) |
| `ink` | `#2E3626` | titulares, footer, desplegables |
| `body` | `#5D5D5C` | texto de cuerpo |
| `bg` | `#FFFFFF` | fondo base |
| `soft` | `#F8F5F0` | tarjetas de tratamiento, secciones alternas |
| `softer` | `#FBF9F5` | variante de fondo |
| `card-number` | `#E5DFC9` | números decorativos grandes de tarjetas |
| overlay heroes | `rgba(0,0,0,.35–.45)` | legibilidad de H1 blanco |

- H1 hero ~64–72px (móvil 36–40), H2 ~42–48px (móvil 28–32), títulos tarjeta 20–24px, eyebrow ~14px mayúsculas tracking amplio, cuerpo 16–17px / line-height 1.6
- Botón primario: bg accent, texto blanco, padding ~14×30, radius 4–6px, peso 500
- Botón circular flecha: ~56px, borde fino accent, flecha `→` (en tarjetas de tratamiento abre acordeón "Qué tratamos")
- Contenedor máx ~1140–1360px; imágenes con radius 10–16px
- Responsive: grids 3→2 (tablet) →1 (móvil); menú hamburguesa <1024px
- Animaciones: fade-in-up/left/right al entrar en viewport (IntersectionObserver), acordeones slide suave, carrusel deslizante

## Datos pendientes del cliente (spec LAUVEL §15)

Ya recibidos y volcados: ciudad/dirección, teléfono, email, Instagram, equipo (nombres/roles/bios/fotos de Laura, Daniel y Lucía), gratuidad de primera consulta (sí), titular RGPD (Laura Velasco Zambrano, autónoma, NIF 49524024X), ficha de Google Maps. → **Todos en `src/data/site.ts`**.

Siguen pendientes: **WhatsApp** (la clienta lo dejó en blanco — decidir si se usa el teléfono principal), **bio ampliada de Pablo Sierra** (fisioterapeuta; ya visible con bio provisional facilitada por él), logo definitivo. Descartados por la clienta: selector de idioma (solo ES), logos de financiación, aseguradoras, Twitter/X y otras redes.

## Imágenes

En `src/assets/images/`. Se sirven vía `astro:assets` (`<Image>`, WebP responsive). Estado actual:

- **Fotos reales de la clínica**: `fachada.jpeg` (fachada con el rótulo; encabezado de inicio y fondo de «Estamos aquí para ayudarte» en `ContactSection.astro`), `hero-contacto.jpeg` (mostrador de recepción), `form-bg.jpeg` (sala de logopedia; bloque «tu bienestar» de inicio), `team-1.jpeg` (Laura), `team-2.jpeg` (Daniel), `team-3.jpeg` (Lucía), `team-4.jpeg` (Pablo), `hero-quienes.jpeg` (foto de grupo), `hero-logopedia.jpeg` (logopeda con un niño frente al espejo), `hero-pedagogia.jpeg` (despacho con mesa y cuadros de flores), `hero-fisioterapia.jpeg` (Pablo en sesión), `hero-psicologia-adultos.jpeg` (psicóloga en consulta; también encabeza `/psicologia/`), `hero-psicologia-infantil.jpeg` (sala de espera infantil), `logopedia-consulta.jpeg` (consulta con mesa, junto a la introducción de Logopedia), `espacio-velas.jpeg` (velas; bloque «Un espacio para ti» de Psicología adultos) y `psicologia-infantil-juego.jpeg` (cubos de alimentos; bloque «Un espacio de confianza» de Psicología infantil).
- **Variantes panorámicas** (`*-wide.jpeg`, recortes 16:9 de las verticales para art direction): `fachada-wide`, `hero-contacto-wide`, `hero-logopedia-wide`, `hero-pedagogia-wide`, `hero-fisioterapia-wide`, `hero-psicologia-adultos-wide`, `hero-psicologia-infantil-wide`. Se sirven en escritorio vía `<source media="(min-width: 768px)">` en `Hero.astro` (prop `imageWide`) y `ContactSection.astro`; en móvil se usa la vertical original. Si se sustituye una foto vertical, regenerar su `-wide` con el mismo encuadre. En inicio, contacto y las páginas de servicio (logopedia, pedagogía, fisioterapia y psicología) `Hero` lleva `split` (la clienta prefiere ver las fotos de cabecera en vertical): desde 1024px el título va sobre fondo `accent` y la foto vertical se muestra entera a la derecha (4:5), porque a todo el ancho se ampliaba demasiado; las `-wide` solo se usan entre 768 y 1023px.
- **Variantes 2×** (`*-wide-2x.jpeg`): reescalado Lanczos3 + enfoque suave de las `-wide` para viewports >1536px de ancho (las originales son 1086–1536px y el navegador las estiraba). Se sirven en el mismo srcset (`imageWide2x` en `Hero.astro`).
- **Provisional (generada con IA)**: `materials.jpg` (tarjetas de animales; imagen pequeña del bloque «tu bienestar» de inicio), importada con `scripts/import-images.mjs`, que recorta el 6% inferior para eliminar la marca de agua.

El mapa de contacto usa el embed oficial de la ficha de Google (`site.mapEmbedUrl`); `Placeholder.astro` queda solo como fallback si la dirección estuviera pendiente.

## Scripts de utilidad (procesamiento de imágenes, vía `sharp`)

- `npm run import-images` — importa/recorta las imágenes de `images-reference/` a `src/assets/images/`
- `npm run generate-og` — genera `public/og-default.jpg` a partir del SVG del logo
- `npm run generate-favicon` — genera los favicons desde `src/assets/images/logo-lv.svg` (el LV sin el marco, vectorizado del logo): `favicon.svg` verde que pasa a blanco en modo oscuro, ICO/PNG verdes sobre transparente y `apple-touch-icon.png` con fondo blanco. En `BaseLayout.astro` el `<link>` del ICO debe declarar `sizes="32x32"`: si declara 16x16, Chrome lo prefiere al SVG y se pierde la variante oscura
- `npm run logo:black` / `npm run logo:thicken` — variantes de procesado del logo
- `npm run remove-white-bg` — elimina fondo blanco de una imagen
- `npm run fetch-reviews` — descarga las reseñas de Google (Places API New) a `src/data/google-reviews.json`. Requiere `GOOGLE_PLACES_API_KEY` (sin `PUBLIC_`) en `.env`; `GOOGLE_PLACE_ID` es opcional (se resuelve por dirección). Sin key no hace nada. El workflow `.github/workflows/refresh-reviews.yml` lo ejecuta cada lunes y commitea los cambios, lo que dispara el redeploy en Vercel. Si `google-reviews.json` tiene reseñas, `testimonials.ts` las usa en lugar de los placeholders.
- Mientras no haya API key, las reseñas se actualizan **a mano** en `src/data/google-reviews.json`: ordenadas de la más reciente a la más antigua y con fecha «Mes de AAAA» (las relativas tipo «Hace 3 semanas» caducan). `testimonials.ts` muestra como mucho 10, con texto y de 4–5★. Excluir reseñas de personas vinculadas a la clínica.

Son herramientas puntuales de mantenimiento, no parte del build.

## Checklist SEO por página (spec LAUVEL §13)

- `title` del spec (sustituir `[Ciudad]` cuando se confirme) + meta description + canonical
- Un solo H1 por página; jerarquía H2/H3 correcta
- `<strong>` en keywords dentro de los textos (SEO on-page, como en la referencia)
- NAP consistente (nombre/dirección/teléfono desde `site.ts`)
- JSON-LD en layout principal; sitemap y robots.txt generados
- Slugs en español; cuando se confirme ciudad: `/logopedia-en-[ciudad]/` etc. con redirects

## Convenciones de código

- Componentes `.astro` en PascalCase bajo `src/components/{ui,layout,sections,widgets,seo}/`
- Contenido estructurado en `src/data/*.ts` tipado; las páginas no hardcodean listas (servicios, tratamientos, equipo, testimonios, pasos)
- Imágenes con `astro:assets` cuando lleguen las reales; alt descriptivo en español
- Accesibilidad: labels asociados en formularios, foco visible, `aria-expanded`/`aria-controls` en acordeones y menús, contraste AA
- Sin comentarios en el código salvo que aporten contexto no obvio
- Español para contenido/UI; inglés para nombres de variables/funciones
