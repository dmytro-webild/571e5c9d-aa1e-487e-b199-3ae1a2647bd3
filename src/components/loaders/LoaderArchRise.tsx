"use client";

import { motion } from "motion/react";
import LoaderStackLayers from "@/components/loaders/LoaderStackLayers";

type Cta = { text: string; href?: string };

type ArchHeroHeadProps = {
  label?: string;
  title?: string;
  description?: string;
  rotatingWords?: string[];
  rotateIn?: "title" | "label" | "middle";
  primaryButton?: Cta;
  secondaryButton?: Cta;
  brand?: string;
  mark?: string;
  tagline?: string;
  taglineWords?: string[];
};

type ArchImage = { imageSrc: string; imageAlt?: string };

type LoaderArchRiseProps = ArchHeroHeadProps & {
  items?: ArchImage[];
  onComplete?: () => void;
};

const ARCHES = ["bg-foreground/25", "bg-foreground/45", "bg-foreground", "bg-foreground/45", "bg-foreground/25"];

const LoaderArchRise = ({ label, title, brand, onComplete }: LoaderArchRiseProps) => {
  const text = brand || label || title;

  return (
    <LoaderStackLayers
      onComplete={onComplete}
      liftAt={1.1}
      doneAt={2}
      coverClassName="bg-background"
      curtainClassNames={["text-tint-3", "text-tint-2", "text-background"]}
      intro={
        <>
          {text && (
            <div className="overflow-clip px-[var(--gutter)]">
              <motion.p
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="text-center font-[family-name:var(--font-heading)] text-[length:max(1.75rem,var(--text-h3))] font-bold uppercase leading-[1.05] tracking-[0.04em] text-foreground"
              >
                {text}
              </motion.p>
            </div>
          )}
          <div className="flex h-[min(24vw,7.5rem)] items-end gap-[min(1.6vw,0.5rem)] overflow-clip">
            {ARCHES.map((tint, i) => (
              <motion.div
                key={i}
                initial={{ y: "102%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.07 }}
                className={`h-full w-[min(10vw,3rem)] rounded-none ${tint}`}
              />
            ))}
          </div>
        </>
      }
    />
  );
};

export default LoaderArchRise;
