import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const hero = document.querySelector<HTMLElement>('#hero');
  if (!hero) return;

  const restingDepth = () => window.innerWidth < 768 ? 6 : 9;
  const curve = { depth: restingDepth() };
  const renderCurve = () => {
    const depth = Math.max(0.01, Math.abs(curve.depth));
    if (curve.depth >= 0) {
      const center = 67 + depth;
      hero.style.setProperty('--base-mask', `radial-gradient(75% ${depth}% at 50% calc(${center}% + var(--curve-offset, 0px)), #000 99.9%, transparent 100%), linear-gradient(to bottom, transparent calc(${center}% + var(--curve-offset, 0px)), #000 calc(${center}% + var(--curve-offset, 0px)))`);
      hero.style.setProperty('--base-mask-composite', 'add');
    } else {
      const center = 67 - depth;
      hero.style.setProperty('--base-mask', `radial-gradient(75% ${depth}% at 50% calc(${center}% + var(--curve-offset, 0px)), transparent 99.9%, #000 100%), linear-gradient(to bottom, transparent calc(${center}% + var(--curve-offset, 0px)), #000 calc(${center}% + var(--curve-offset, 0px)))`);
      hero.style.setProperty('--base-mask-composite', 'intersect');
    }
  };
  const moveCurve = gsap.quickTo(curve, 'depth', { duration: 0.7, ease: 'power3.out', onUpdate: renderCurve });
  const resetCurve = gsap.delayedCall(0.15, () => moveCurve(restingDepth())).pause();
  const trigger = ScrollTrigger.create({
    trigger: hero,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      moveCurve(gsap.utils.clamp(-40, 45, restingDepth() + self.getVelocity() / 45));
      resetCurve.restart(true);
    },
    onLeave: () => moveCurve(restingDepth()),
    onLeaveBack: () => moveCurve(restingDepth()),
  });

  return () => {
    trigger.kill();
    resetCurve.kill();
    hero.style.removeProperty('--base-mask');
    hero.style.removeProperty('--base-mask-composite');
  };
});

ScrollTrigger.create({
  trigger: '#hero',
  start: 'top top',
  end: 'bottom top',
  onLeave: () => gsap.set('#hero-title', { visibility: 'hidden' }),
  onEnterBack: () => gsap.set('#hero-title', { visibility: 'visible' }),
});

const updateWorkProgress = (self: ScrollTrigger) => {
  const work = self.trigger;
  if (!(work instanceof HTMLElement)) return;
  work.dataset.carouselProgress = String(self.progress);
  work.dataset.carouselStart = String(self.start);
  work.dataset.carouselEnd = String(self.end);
  work.dispatchEvent(new Event('carousel-progress'));
};

ScrollTrigger.create({
  trigger: '#work',
  start: 'top top',
  end: () => `+=${window.innerHeight}`,
  pin: true,
  onUpdate: updateWorkProgress,
  onRefresh: updateWorkProgress,
});

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.to('[data-about-parallax]', {
    yPercent: 40,
    ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true },
  });
  gsap.to('[data-services-drink]', {
    y: 100,
    ease: 'none',
    scrollTrigger: { trigger: '[data-services-drink]', start: 'top bottom', end: 'bottom top', scrub: true },
  });
});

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
      const image = document.querySelector<HTMLImageElement>('[data-services-image]');
      const images = ['/corte-a-tijera.webp', '/degradado-bajo.webp', '/barba-perfilada.webp'];
      if (image) {
        images.forEach((src) => { const preload = new Image(); preload.src = src; });
        ScrollTrigger.create({
          trigger: '#services',
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const src = images[Math.floor(Math.max(0, self.scroll() - self.start) / 24) % images.length];
            if (image.getAttribute('src') !== src) image.src = src;
          },
        });
      }
      let textAnimationComplete = false;
      const words = gsap.utils.toArray<HTMLElement>('[data-services-word]');
      const listeners = words.map((word) => {
        const animateWord = (condensed: boolean) => {
          if (!textAnimationComplete) return;
          gsap.to(word, {
            fontVariationSettings: condensed
              ? '"wght" 200, "wdth" 50, "opsz" 20, "GRAD" 20'
              : '"wght" 900, "wdth" 100, "opsz" 20, "GRAD" 20',
            letterSpacing: condensed ? '0em' : '0.05em',
            duration: 0.6,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };
        const enter = () => animateWord(true);
        const leave = () => animateWord(false);
        word.addEventListener('mouseenter', enter);
        word.addEventListener('mouseleave', leave);
        return () => {
          word.removeEventListener('mouseenter', enter);
          word.removeEventListener('mouseleave', leave);
        };
      });
      gsap.fromTo('[data-services-text]',
        { fontVariationSettings: '"wght" 200, "wdth" 50, "opsz" 20, "GRAD" 20', letterSpacing: (_index, target) => target.hasAttribute('data-services-word') ? '0em' : 'normal' },
        {
          fontVariationSettings: '"wght" 900, "wdth" 100, "opsz" 20, "GRAD" 20',
          letterSpacing: (_index, target) => target.hasAttribute('data-services-word') ? '0.05em' : 'normal',
          delay: 0.4,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
          onComplete: () => { textAnimationComplete = true; },
          scrollTrigger: { trigger: rows[0], start: 'top 50%' },
        },
      );
      return () => listeners.forEach((remove) => remove());
    }
  }
});

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.fromTo('[data-reviews-background]',
    { clipPath: 'inset(0 0 100% 0)' },
    {
      clipPath: 'inset(0 0 0% 0)',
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
  const backToTop = document.querySelector<HTMLAnchorElement>('[data-back-to-top]');
  const servicesLink = document.querySelector<HTMLButtonElement>('[data-scroll-to-services]');
  const scrollToTop = (event: MouseEvent) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lenis.scrollTo('#hero');
  };

  const scrollToServices = (event: MouseEvent) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lenis.scrollTo('#services', { duration: 1 });
  };

  backToTop?.addEventListener('click', scrollToTop);
  servicesLink?.addEventListener('click', scrollToServices);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(update);

  return () => {
    backToTop?.removeEventListener('click', scrollToTop);
    servicesLink?.removeEventListener('click', scrollToServices);
    gsap.ticker.remove(update);
    lenis.destroy();
  };
});

// Jump directly when the user requests reduced motion.
gsap.matchMedia().add('(prefers-reduced-motion: reduce)', () => {
  const servicesButton = document.querySelector<HTMLButtonElement>('[data-scroll-to-services]');
  const scrollToServices = () => document.querySelector('#services')?.scrollIntoView({ behavior: 'instant' });
  servicesButton?.addEventListener('click', scrollToServices);
  return () => servicesButton?.removeEventListener('click', scrollToServices);
});
