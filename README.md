# EboBarber

Proyecto base con Astro, TypeScript, Tailwind CSS, GSAP y Lenis.

```sh
npm install
npm run dev
```

Otros comandos: `npm run check`, `npm run build` y `npm run preview`.

Lenis se sincroniza con GSAP y ScrollTrigger desde `src/scripts/scroll.ts`. Se desactiva cuando el usuario prefiere movimiento reducido.

Para generar el sitemap y las URLs canónicas y sociales, compila con el origen público definitivo, por ejemplo `SITE_URL=https://example.com npm run build`. Sin `SITE_URL` se omiten estas URLs y el sitemap para evitar publicar un dominio incorrecto. El certificado HTTPS y la redirección a la versión canónica se configuran en el alojamiento.
