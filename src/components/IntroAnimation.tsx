import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import jasonImg from "../assets/jason.webp";

interface IntroAnimationProps {
  onComplete: () => void;
}

const LETTERS = ['A', 'b', 'r', 'a', 'h', 'a', 'm'];

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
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
      // Letters start spread apart and faded; Jason, ring and "dev/" are hidden.
      gsap.set(lettersRef.current, (i: number) => ({
        opacity: 0,
        x: (i - 3) * 48,
        y: 24,
      }));
      gsap.set(jasonRef.current, { opacity: 0, scale: 0.8, y: 20 });
      gsap.set(ringRef.current, { opacity: 0, scale: 0.9, rotation: 0 });
      gsap.set(devRef.current, { opacity: 0, y: 12 });

      // 1. 0.0–0.8s: the letters of "Abraham" come together into the name
      tl.to(lettersRef.current, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "expo.out",
      }, 0)
      // 2. 0.8–1.8s: Jason fades and scales in, on the black — no white borders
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
      {/* "Abraham" — letters come together */}
      <div className="flex items-center justify-center text-[16vw] sm:text-[14vw] md:text-[11vw] lg:text-[9rem] font-bold tracking-tighter leading-none font-sans">
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            ref={(el) => {
              if (el) lettersRef.current[i] = el;
            }}
            className="inline-block text-foreground will-change-transform"
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Jason the croissant on a MacBook — rounded frame, no border, no white */}
      <div
        ref={jasonRef}
        className="relative w-56 h-56 md:w-72 md:h-72 will-change-transform"
      >
        {/* Rotating ring — accent + faint foreground only, no white */}
        <div
          ref={ringRef}
          className="absolute -inset-2 rounded-3xl border-2 border-foreground/10 border-t-accent will-change-transform pointer-events-none"
        />
        <div className="w-full h-full rounded-3xl overflow-hidden bg-background">
          <img
            src={jasonImg}
            alt="Jason the croissant sitting on a MacBook"
            className="object-cover w-full h-full"
          />
        </div>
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
