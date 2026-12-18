import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import anniversary from "@/assets/home-slide-anniversary.webp.asset.json";
import crypto from "@/assets/home-slide-crypto.webp.asset.json";
import gold from "@/assets/home-slide-gold.webp.asset.json";

const SLIDES = [
  { src: crypto.url, height: 351, alt: "Unlock the power of crypto trading. Trade, invest, earn more. Start trading." },
  { src: gold.url, height: 376, alt: "Gold Trade. Trade gold, grow wealth. Start trading." },
  { src: anniversary.url, height: 409, alt: "GoldVault Exchange 13th anniversary. 13 years of trust and excellence. Start trading." },
];

/** Swipeable promotional banners. Moves only when the visitor swipes or taps a dot. */
export function HomeBanner() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section aria-label="Promotions" aria-roledescription="carousel">
      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (el.clientWidth > 0) setActive(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {SLIDES.map((slide, i) => (
          <Link
            key={slide.src}
            to="/trade"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}: ${slide.alt}`}
            className="flex aspect-[1200/385] w-full shrink-0 snap-center items-center"
          >
            <img
              src={slide.src}
              alt=""
              width={1200}
              height={slide.height}
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
              draggable={false}
              className="size-full object-contain"
            />
          </Link>
        ))}
      </div>
      <div className="mt-1 flex justify-center">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show banner ${i + 1}`}
            aria-current={i === active}
            className="flex h-6 items-center px-1"
          >
            <span
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/50"}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
