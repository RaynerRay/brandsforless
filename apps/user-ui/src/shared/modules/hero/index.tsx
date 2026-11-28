"use client";
import useLayout from "apps/user-ui/src/hooks/useLayout";
import { ArrowUpRight } from "lucide-react";
import { Bricolage_Grotesque } from "next/font/google";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const FALLBACK_IMG =
  "https://ik.imagekit.io/fz0xzwtey/products/slider-img-1.png?updatedAt=1744358118885";

/* Brand palette: yellow #FFD60A, black #000, white #fff */

// next/image throws "Invalid URL" for any src that is not a root-relative path
// ("/img.png") or a full http(s) URL, so anything else falls back to the default.
const safeSrc = (src?: string | null) => {
  const value = typeof src === "string" ? src.trim() : "";
  if (!value) return FALLBACK_IMG;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? value
      : FALLBACK_IMG;
  } catch {
    return FALLBACK_IMG;
  }
};

const Hero = () => {
  const router = useRouter();
  const { layout } = useLayout();

  return (
    <section className="relative w-full overflow-hidden bg-[#FFD60A] text-black">
      {/* One-time entrance for the shoe; disabled for reduced-motion users */}
      <style>{`
        @keyframes hero-drop {
          from { opacity: 0; transform: translateY(48px) scale(.92); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .hero-drop { animation: hero-drop .8s cubic-bezier(.2,.9,.3,1.2) both; }
        @media (prefers-reduced-motion: reduce) {
          .hero-drop { animation: none; }
        }
      `}</style>

      {/* dot grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative mx-auto flex min-h-[85vh] w-[90%] flex-col items-center gap-10 py-14 md:w-[80%] md:flex-row md:gap-6 md:py-0">
        {/* Copy */}
        <div className="md:w-1/2">
          <h1
            className={`${display.className} text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight`}
          >
            Kicks that
            <br />
            keep up
            <br />
            with you.
          </h1>

          <p className="mt-6 max-w-md text-lg font-medium leading-relaxed text-black/80">
            The 2026 sneaker collection just landed. Bold colours, fresh drops,
            prices from $10.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => router.push("/products")}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-black pl-7 pr-2 text-base font-bold text-white transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              Shop sneakers
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD60A] text-black transition group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
            </button>

            <span className="inline-flex -rotate-2 items-center rounded-full border-2 border-dashed border-black px-4 py-2 text-sm font-bold">
              10% off this week
            </span>
          </div>
        </div>

        {/* Visual */}
        <div className="relative flex w-full justify-center md:w-1/2">
          {/* giant outlined year sits behind the shoe */}
          <span
            aria-hidden
            className={`${display.className} pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(7rem,22vw,17rem)] font-extrabold leading-none text-transparent`}
            style={{ WebkitTextStroke: "2px #000" }}
          >
            2026
          </span>

          <div className="relative aspect-square w-[min(80vw,480px)]">
            <div className="absolute inset-0 rounded-full bg-white" />

            <div className="hero-drop absolute inset-0 flex items-center justify-center">
              <div className="-rotate-12 transition-transform duration-500 ease-out hover:-rotate-6 hover:scale-105">
                <Image
                  src={safeSrc(layout?.banner)}
                  alt="Featured sneaker from the 2026 collection"
                  width={560}
                  height={560}
                  priority
                  className="h-auto w-[115%] max-w-none drop-shadow-[0_30px_30px_rgba(0,0,0,0.35)]"
                />
              </div>
            </div>

            {/* price sticker */}
            <div
              className={`${display.className} absolute -left-2 top-4 flex h-24 w-24 rotate-[-10deg] flex-col items-center justify-center rounded-full bg-black text-[#FFD60A] shadow-lg md:-left-6 md:h-28 md:w-28`}
            >
              <span className="text-xs font-bold leading-none">from</span>
              <span className="text-3xl font-extrabold leading-none md:text-4xl">
                $10
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;