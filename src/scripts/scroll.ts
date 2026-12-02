import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

gsap.matchMedia().add({
  motion: '(prefers-reduced-motion: no-preference)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
}, (context) => {
  const rows = gsap.utils.toArray<HTMLElement>('[data-services-row]');
  if (rows.length) {
    gsap.to(rows, {
      scaleX: 0,
      transformOrigin: (index) => index % 2 === 0 ? 'left center' : 'right center',
      duration: context.conditions?.reducedMotion ? 0 : 0.3,
      stagger: context.conditions?.reducedMotion ? 0 : 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: rows[0], start: 'top 50%' },
    });
    if (!context.conditions?.reducedMotion) {
      gsap.fromTo('[data-services-text]',
        { fontVariationSettings: '"wght" 200, "wdth" 50, "opsz" 20, "GRAD" 20' },
        {
          fontVariationSettings: '"wght" 900, "wdth" 100, "opsz" 20, "GRAD" 20',
          delay: 0.4,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: rows[0], start: 'top 50%' },
        },
      );
    }
  }
});

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.fromTo('[data-reviews-background]',
    { scaleY: 0, transformOrigin: 'center top' },
    {
      scaleY: 1,
      duration: 1,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: '#reviews', start: 'top 60%' },
    },
  );
});

// Keep native scrolling when the user requests reduced motion.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis();
  const update = (time: number) => lenis.raf(time * 1000);

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(update);

  return () => {
    gsap.ticker.remove(update);
    lenis.destroy();
  };
});
