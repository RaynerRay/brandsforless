"use client";

import React from "react";
import Link from "next/link";
import {
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  MapPin,
  ArrowUp,
  Tag,
} from "lucide-react";
import { usePathname } from "next/navigation";

/* Brand palette: black #000, yellow #FFD60A, white #fff */

const PHONE_DISPLAY = "+263 717 116 953";
const PHONE_HREF = "tel:+263717116953";
const EMAIL = "info@brandsforless.co.zw"; // update if you have a BrandsCorner address
const CREDIT_URL = "https://www.linkedin.com/in/godfrey-rayner-96b81965/";

const socials = [
  { label: "Facebook", icon: <Facebook size={18} />, href: "#" },
  { label: "Twitter", icon: <Twitter size={18} />, href: "#" },
  { label: "LinkedIn", icon: <Linkedin size={18} />, href: CREDIT_URL },
];

const accountLinks: [string, string][] = [
  ["Track orders", "/track-orders"],
  ["Shipping", "/shipping"],
  ["Wishlist", "/wishlist"],
  ["My account", "/account"],
  ["Order history", "/order-history"],
  ["Returns", "/returns"],
];

const infoLinks: [string, string][] = [
  ["Our story", "/about"],
  ["Careers", "/careers"],
  ["Privacy policy", "/privacy-policy"],
  ["Terms & conditions", "/terms"],
  ["Latest news", "/news"],
  ["Contact us", "/contact"],
];

const linkClass =
  "text-[15px] font-medium text-white/65 transition-colors hover:text-[#FFD60A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded";

const LinkColumn = ({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) => (
  <div>
    <h4 className="mb-5 text-lg font-bold text-white">{title}</h4>
    <ul className="flex flex-col gap-3">
      {links.map(([label, href]) => (
        <li key={label}>
          <Link href={href} className={linkClass}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  const pathname = usePathname();
  if (pathname === "/inbox") return null;

  return (
    <footer className="relative w-full overflow-hidden border-t-4 border-[#FFD60A] bg-black text-white">
      <div className="relative mx-auto w-[90%] max-w-[1200px] pt-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="BrandsCorner home"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="flex h-10 w-10 -rotate-6 items-center justify-center rounded-xl bg-[#FFD60A] ring-2 ring-white">
                <Tag size={20} strokeWidth={2.5} className="text-black" />
              </span>
              <span className="text-[19px] font-extrabold leading-[1.05] tracking-tight text-white">
                Brands
                <br />
                Corner
              </span>
            </Link>

            <p className="mt-5 max-w-[260px] text-[15px] leading-relaxed text-white/65">
              Premium brands at unbeatable prices. Your destination for quality
              fashion and lifestyle products in Zimbabwe.
            </p>

            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => {
                const external = s.href.startsWith("http");
                return (
                  <Link
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/25 text-white transition hover:border-[#FFD60A] hover:bg-[#FFD60A] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {s.icon}
                  </Link>
                );
              })}
            </div>
          </div>

          <LinkColumn title="My account" links={accountLinks} />
          <LinkColumn title="Information" links={infoLinks} />

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-lg font-bold text-white">Talk to us</h4>
            <p className="mb-1 text-sm text-white/55">Got questions? Call us</p>
            <a
              href={PHONE_HREF}
              className="mb-6 block text-2xl font-extrabold tracking-tight text-[#FFD60A] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
            >
              {PHONE_DISPLAY}
            </a>

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-start gap-3 text-[15px] text-white/65 transition-colors hover:text-white"
              >
                <Mail size={18} className="mt-0.5 flex-shrink-0 text-[#FFD60A]" />
                {EMAIL}
              </a>

              <div className="flex items-start gap-3 text-[15px] leading-relaxed text-white/65">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-[#FFD60A]" />
                <span>
                  Shop A13, Fort Street Mall
                  <br />
                  Bulawayo, Zimbabwe
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Outlined wordmark, echoes the "2026" in the hero */}
        <div
          aria-hidden
          className="mt-16 select-none overflow-hidden text-center text-[clamp(3rem,14vw,11rem)] font-extrabold leading-[0.9] tracking-tight text-transparent"
          style={{ WebkitTextStroke: "2px rgba(255,255,255,.18)" }}
        >
          BrandsCorner
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-6">
          <p className="m-0 text-sm text-white/50">
            © {new Date().getFullYear()} BrandsCorner. All rights reserved.{" "}
            <Link
              href={CREDIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FFD60A] transition-opacity hover:opacity-70"
            >
              Godfrey Rayner
            </Link>
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD60A] text-black transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowUp size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;