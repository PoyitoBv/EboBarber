import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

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
