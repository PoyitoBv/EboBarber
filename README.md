# MO'S SHARP STYLE Barber

Proyecto base con Astro, TypeScript, Tailwind CSS, GSAP y Lenis.

```sh
npm install
npm run dev
```

Otros comandos: `npm run check`, `npm run build` y `npm run preview`.

Lenis se sincroniza con GSAP y ScrollTrigger desde `src/scripts/scroll.ts`. Se desactiva cuando el usuario prefiere movimiento reducido.

La URL pública predeterminada es `https://mossharpstypebarber.netlify.app/`. Se usa para el sitemap, robots.txt, la etiqueta canónica y las imágenes sociales. Para cambiarla, compila con `SITE_URL=https://tu-dominio.example npm run build`.
