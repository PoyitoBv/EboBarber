# MO'S SHARP STYLE Barber

Proyecto base con Astro, TypeScript, Tailwind CSS, GSAP y Lenis.

```sh
npm install
npm run dev
```

Otros comandos: `npm run check`, `npm run build` y `npm run preview`.

Lenis se sincroniza con GSAP y ScrollTrigger desde `src/scripts/scroll.ts`. Se desactiva cuando el usuario prefiere movimiento reducido.

Antes de publicar, compila con la URL pública definitiva: `SITE_URL=https://tu-dominio.example npm run build`. Esa URL se usa para el sitemap, robots.txt, la etiqueta canónica y las imágenes sociales. Sin `SITE_URL`, la página se marca como `noindex` y robots.txt bloquea la indexación para evitar que un despliegue provisional aparezca en buscadores.
