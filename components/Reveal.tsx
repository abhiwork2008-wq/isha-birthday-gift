"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type RevealVariant = "fade" | "pop" | "bounce" | "wiggle";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
  variant?: RevealVariant;
  [key: `aria-${string}`]: unknown;
  role?: string;
};

// Each preset only describes the HIDDEN starting state + how it eases back
// to neutral (duration/ease). Reveal always animates every transform prop
// back to its neutral rest value, so nothing gets left stuck mid-motion
// regardless of which properties a given preset uses.
const VARIANTS: Record<RevealVariant, gsap.TweenVars> = {
  fade: { y: 20, opacity: 0, duration: 0.72, ease: "power3.out" },
  pop: { scale: 0.94, y: 14, rotation: -1.2, opacity: 0, duration: 0.72, ease: "power3.out" },
  bounce: { y: 18, scale: 0.96, opacity: 0, duration: 0.72, ease: "back.out(1.35)" },
  wiggle: { y: 14, scale: 0.95, rotation: -1.5, opacity: 0, duration: 0.68, ease: "back.out(1.4)" },
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  variant = "fade",
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(node, { opacity: 1, y: 0, x: 0, rotation: 0, scale: 1 });
      return;
    }

    const from = { ...VARIANTS[variant] };
    gsap.set(node, { ...from });

    const show = () => {
      gsap.to(node, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: from.duration,
        ease: from.ease,
        delay: delay / 1000,
        overwrite: true,
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 90%",
      once: true,
      onEnter: show,
    });

    return () => trigger.kill();
  }, [variant, delay]);

  const Tag = as as any;

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
