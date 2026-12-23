import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import jasonImg from "../assets/jason.webp";

interface IntroAnimationProps {
  onComplete: () => void;
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const abrahamRef = useRef<HTMLDivElement>(null);
  const jasonRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const devRef = useRef<HTMLSpanElement>(null);

  // useLayoutEffect runs BEFORE the browser paints the screen,
  // completely eliminating the split-second "flash" glitch.
  useLayoutEffect(() => {
    document.body.style.overflow = 'hidden';

    // gsap.context ensures all animations are scoped and cleaned up perfectly in React
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.1,
        onComplete: () => {
          document.body.style.overflow = 'unset';
          onComplete();
        }
      });

      // Initial states are set before the user ever sees the screen.
      // "Abraham" just appears — no letters coming together.
      // Jason, ring and "dev/" are hidden.
      gsap.set(abrahamRef.current, { opacity: 0 });
      gsap.set(jasonRef.current, { opacity: 0, scale: 0.8, y: 20 });
      gsap.set(ringRef.current, { opacity: 0, scale: 0.9, rotation: 0 });
      gsap.set(devRef.current, { opacity: 0, y: 12 });

      // 1. 0.0–0.8s: "Abraham" just appears
      tl.to(abrahamRef.current, {
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
      }, 0)
      // 2. 0.8–1.8s: Jason fades and scales in — no frame, no background,
      // the whole black intro is the background
      .to(jasonRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.0,
        ease: "back.out(1.4)",
      }, 0.8)
      // 3. 1.8–2.8s: a thin ring rotates one full turn around Jason
      .to(ringRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      }, 1.8)
      .to(ringRef.current, {
        rotation: 360,
        duration: 1.0,
        ease: "none",
      }, 1.8)
      .to(ringRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
      }, 2.65)
      // 4. 2.8–3.3s: "dev/" appears in accent
      .to(devRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      }, 2.8)
      // 5. Brief hold, then 3.5–4.3s: lift the curtain and open into the site
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "expo.inOut",
      }, 3.5);
    });

    return () => {
      ctx.revert(); // Clean up GSAP context on unmount
      document.body.style.overflow = 'unset';
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-8 overflow-hidden"
    >
      {/* "Abraham" — just appears */}
      <div
        ref={abrahamRef}
        className="flex items-center justify-center text-[16vw] sm:text-[14vw] md:text-[11vw] lg:text-[9rem] font-bold tracking-tighter leading-none font-sans text-foreground will-change-transform"
      >
        Abraham
      </div>

      {/* Jason the croissant pressing the MacBook — no frame, no background,
          just the image itself, on the black intro background */}
      <div
        ref={jasonRef}
        className="relative w-56 h-56 md:w-72 md:h-72 will-change-transform"
      >
        {/* Rotating ring — accent + faint foreground only, no white */}
        <div
          ref={ringRef}
          className="absolute -inset-2 rounded-3xl border-2 border-foreground/10 border-t-accent will-change-transform pointer-events-none"
        />
        <img
          src={jasonImg}
          alt="Jason the croissant pressing the keys on a MacBook"
          className="object-cover w-full h-full"
        />
      </div>

      {/* "dev/" in accent */}
      <span
        ref={devRef}
        className="inline-block text-accent font-mono text-2xl md:text-3xl tracking-widest will-change-transform"
      >
        dev/
      </span>
    </div>
  );
}
