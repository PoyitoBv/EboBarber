# EboBarber

Proyecto base con Astro, TypeScript, Tailwind CSS, GSAP y Lenis.

```sh
npm install
npm run dev
```

Otros comandos: `npm run check`, `npm run build` y `npm run preview`.

Lenis se sincroniza con GSAP y ScrollTrigger desde `src/scripts/scroll.ts`. Se desactiva cuando el usuario prefiere movimiento reducido.

El sitemap y las URLs canónicas y sociales usan `https://ebobarber.netlify.app/`. Si cambia el dominio, se puede indicar otro origen al compilar con `SITE_URL=https://example.com npm run build`. El certificado HTTPS y la redirección a la versión canónica se configuran en el alojamiento.
