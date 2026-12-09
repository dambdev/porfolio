# Porfolio Personal

Este es mi sitio web personal de portfolio ([damb.dev](https://damb.dev)), desarrollado con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com). Se publica como HTML estático: no usa ningún framework en el navegador, solo unos pocos scripts de JavaScript.

## 🚀 Características

- 📱 Diseño responsive adaptado a todos los dispositivos
- 🌍 En dos idiomas: español en `/` e inglés en `/en/`
- 🌗 Tema claro y oscuro
- ⌨️ Paleta de comandos (⌘K en Mac, Ctrl K en el resto)
- ♿ Animaciones que respetan «reducir movimiento» y navegación con teclado
- 🔍 SEO: sitemap con `hreflang`, datos estructurados (schema.org) y Open Graph
- 🧩 Secciones para mostrar:
  - Experiencia técnica
  - Proyectos
  - Sobre mí y habilidades
  - Formulario de contacto (funciona también sin JavaScript)

## 🛠️ Tecnologías

- [Astro](https://astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript) (avisos, confeti y efectos hechos a mano, sin librerías)
- [Geist](https://vercel.com/font) (tipografía, vía Fontsource)
- [Formspree](https://formspree.io/) (envío del formulario)

## 💻 Desarrollo local

1. Clona este repositorio:

```bash
git clone git@github.com:dambdev/porfolio.git
cd porfolio
```

2. Instala las dependencias:

```bash
pnpm install
```

3. Crea un archivo `.env` con la URL de tu formulario de Formspree (sin ella, el formulario de contacto no envía nada):

```bash
PUBLIC_FORM_URL="https://formspree.io/f/<id-de-tu-formulario>"
```

4. Inicia el servidor de desarrollo:

```bash
pnpm dev
```

5. Abre [http://localhost:4321](http://localhost:4321) en tu navegador.

## 🚢 Publicación

```bash
pnpm build
```

nginx sirve la carpeta `dist/` tal cual. `pnpm build` ([scripts/build.mjs](./scripts/build.mjs)) compila primero en `.dist-next/`, le añade los marcadores de nonce de la CSP (solo si existe el script de nginx, es decir, en el servidor) y, si todo ha ido bien, la cambia por `dist/`. Si algo falla, `dist/` se queda como estaba.

Para ver qué proyectos y enlaces se abren (clics contados en el registro de nginx, sin cookies), en el servidor:

```bash
node scripts/clics.mjs 30
```

## 🏗️ Estructura del proyecto

```
/
├── public/           # Archivos estáticos (CV, favicons, imágenes para redes)
├── scripts/          # Build y resumen de clics (se ejecutan con Node)
└── src/
    ├── assets/       # Imágenes y recursos
    ├── components/   # Componentes reutilizables
    ├── constants/    # Datos y constantes (experiencia, proyectos, habilidades)
    ├── i18n/         # Textos de la interfaz en cada idioma
    ├── icons/        # Iconos utilizados en la aplicación
    ├── layouts/      # Plantillas de página
    ├── pages/        # Páginas del sitio
    ├── scripts/      # Scripts del navegador
    └── styles/       # Estilos globales
```

## 📝 Licencia

Este proyecto está bajo la Licencia incluida en el archivo [LICENSE](./LICENSE).

## 📬 Contacto

Para cualquier consulta o sugerencia, no dudes en contactarme a través de mi portfolio.
