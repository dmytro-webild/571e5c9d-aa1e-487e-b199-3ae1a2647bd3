"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useWebildHold } from "@/components/kit/webildReady";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type NameWipeLoaderProps = {
  name: string;
  subtitle?: string;
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("name-wipe", "0.625, 0.05, 0, 1");

const NameWipeLoader = ({ name, subtitle, onComplete, className }: NameWipeLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [done, setDone] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  });

  useWebildHold(undefined, !done);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [done, lenis]);

  useGSAP(
    () => {
      if (done) {
        doneRef.current?.();
        return;
      }
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      const tl = gsap
        .timeline({ delay: 0.3, defaults: { ease: EASE }, onComplete: finish })
        .fromTo("[data-panel]", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 0)
        .fromTo("[data-name]", { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, 0.45);

      if (subtitle) {
        tl.fromTo("[data-subtitle]", { yPercent: 110 }, { yPercent: 0, duration: 0.65 }, 0.6);
      }

      tl.set("[data-cover]", { autoAlpha: 0 });
      tl.to("[data-name]", { yPercent: -110, duration: 0.7 }, "+=0.5");

      if (subtitle) {
        tl.to("[data-subtitle]", { yPercent: -110, duration: 0.6 }, "<0.05");
      }

      tl.to("[data-panel]", { yPercent: -100, duration: 1 }, "<0.15");
    },
    { scope: ref, dependencies: [subtitle] },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label="Loading" className={cn("fixed inset-0 z-[100] overflow-clip", className)}>
      <div data-cover className="absolute inset-0 bg-deep" />
      <div
        data-panel
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-deep px-5 text-deep-foreground"
      >
        <div className="overflow-hidden px-4 pt-[0.06em]">
          <p
            data-name
            className="font-[family-name:var(--font-brush)] pb-[0.12em] text-center text-[clamp(4.5rem,16vw,13rem)] uppercase leading-none tracking-[0.02em] text-deep-foreground"
          >
            {name}
          </p>
        </div>
        {subtitle && (
          <div className="overflow-hidden px-2">
            <p
              data-subtitle
              className="font-[family-name:var(--font-body)] pb-[0.1em] text-center text-[clamp(0.875rem,1.25vw,1.125rem)] font-medium leading-none tracking-[0.22em] text-deep-foreground/85"
            >
              {subtitle}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NameWipeLoader;
