import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import ShopAction from "@/components/kit/ShopAction";

type ShopItem = {
  id?: string;
  name: string;
  price: string;
  compareAtPrice?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  soldOut?: boolean;
  href?: string;
  onClick?: () => void;
};

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ProductShopChequerProps = {
  title: string;
  items: ShopItem[];
  buyText?: string;
  soldOutText?: string;
  statusText?: string;
  ariaLabel?: string;
  className?: string;
};

const Tile = ({ item, index, priceChars, buyText, soldOutText }: { item: ShopItem; index: number; priceChars: number; buyText: string; soldOutText: string }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  const longest = Math.max(8, ...item.name.split(/\s+/).map((word) => word.length));
  const label = item.soldOut ? soldOutText : buyText;
  const phoneFlip = index % 2 === 1;
  const deskFlip = Math.floor(index / 2) % 2 === 1;

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: kit.distance }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, ease: kit.ease, delay: (index % 2) * 0.12 }}
      className="grid h-full grid-cols-2"
    >
      <ShopAction
        item={item}
        className={cn(
          "relative block w-full overflow-hidden before:block before:pt-[100%] before:content-['']",
          item.imageFit === "contain" ? "bg-white" : "bg-secondary",
          phoneFlip ? "order-2" : "order-1",
          deskFlip ? "lg:order-2" : "lg:order-1"
        )}
      >
        {item.imageSrc ? (
          <MotionMedia
            src={item.imageSrc}
            alt={item.imageAlt ?? item.name}
            loading="lazy"
            decoding="async"
            initial={reduce ? false : { scale: 1.18 }}
            animate={inView && ready ? { scale: 1 } : undefined}
            transition={{ duration: kit.slow, ease: kit.ease, delay: (index % 2) * 0.12 }}
            className={cn("absolute inset-0 size-full", item.imageFit === "contain" ? "object-contain p-3" : "object-cover")}
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 bg-[conic-gradient(color-mix(in_srgb,var(--foreground)_12%,transparent)_25%,transparent_0_50%,color-mix(in_srgb,var(--foreground)_12%,transparent)_0_75%,transparent_0)] bg-[length:3rem_3rem] bg-[position:left_bottom]" />
        )}
      </ShopAction>
      <div
        data-surface="deep"
        className={cn("min-w-0 bg-deep p-[clamp(0.75rem,1.9vw,1.75rem)] text-deep-foreground", phoneFlip ? "order-1" : "order-2", deskFlip ? "lg:order-1" : "lg:order-2")}
      >
        <div className="flex h-full flex-col [container-type:inline-size]">
          <h3 style={{ fontSize: `min(var(--text-h3), calc(100cqi / ${(longest * 0.52).toFixed(2)}))` }} className="leading-[1.1] [overflow-wrap:anywhere]">
            {item.name}
          </h3>
          {item.description && <p className="mt-2 text-[length:var(--text-small)] leading-[1.4] text-deep-foreground/75 [overflow-wrap:anywhere]">{item.description}</p>}
          <div className="mt-auto flex flex-col items-start gap-[clamp(0.75rem,1.2vw,1.125rem)] pt-[clamp(1rem,2vw,1.75rem)]">
            <p
              style={{ fontSize: `min(calc(var(--text-h1) * 0.9), calc(100cqi / ${(priceChars * 0.52).toFixed(2)}))` }}
              className="flex flex-wrap items-baseline gap-x-[0.35em] gap-y-1 whitespace-nowrap font-[family-name:var(--font-heading)] uppercase leading-[1.05] tabular-nums [font-weight:var(--heading-weight)]"
            >
              {item.price}
              {item.compareAtPrice && <s className="font-[family-name:var(--font-body)] text-[length:var(--text-small)] text-deep-foreground/75">{item.compareAtPrice}</s>}
            </p>
            {buyText && (
              <ShopAction
                item={item}
                buy
                label={`${label}: ${item.name}`}
                className={
                  item.soldOut
                    ? "inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-[var(--radius-button)] border border-deep-foreground/30 px-3 text-center font-[family-name:var(--font-heading)] text-[length:var(--text-label)] uppercase leading-none text-deep-foreground/75 lg:w-fit lg:px-6"
                    : "btn-primary group min-h-11 w-full max-w-full whitespace-normal px-2 lg:w-fit lg:px-6"
                }
              >
                {item.soldOut ? <p>{label}</p> : <NickhoRollLabel text={label} />}
              </ShopAction>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProductShopChequer = ({ title, items = [], buyText = "Buy now", soldOutText = "Sold out", statusText, ariaLabel, className }: ProductShopChequerProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const count = items.length;
  const priceChars = Math.max(6, ...items.map((item) => item.price.length));

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(2.5rem,5vw,4.5rem)]">
        <MaskedLineReveal
          tag="h2"
          text={title}
          from="110%"
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[20ch] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
        />
        {count === 0 && statusText && (
          <p role="status" className="text-center text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
            {statusText}
          </p>
        )}
        {count > 0 && (
          <div className={cn("relative w-full", count === 1 && "max-w-[44rem]")}>
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 }}
              className="absolute inset-x-0 bottom-full h-1 origin-left bg-accent"
            />
            <ul className={cn("grid grid-cols-1", count > 1 && "lg:grid-cols-2")}>
              {items.map((item, index) => (
                <li key={item.id ?? index} className="min-w-0">
                  <Tile item={item} index={index} priceChars={priceChars} buyText={buyText} soldOutText={soldOutText} />
                </li>
              ))}
              {count > 1 && count % 2 === 1 && <li aria-hidden="true" className="hidden [mask-image:linear-gradient(to_right,black,transparent)] lg:block bg-[conic-gradient(color-mix(in_srgb,var(--foreground)_12%,transparent)_25%,transparent_0_50%,color-mix(in_srgb,var(--foreground)_12%,transparent)_0_75%,transparent_0)] bg-[length:3rem_3rem] bg-[position:left_bottom]" />}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductShopChequer;
