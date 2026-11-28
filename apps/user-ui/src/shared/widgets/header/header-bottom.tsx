"use client";
import { useQuery } from "@tanstack/react-query";
import { navItems } from "apps/user-ui/src/configs/constants";
import useUser from "apps/user-ui/src/hooks/useUser";
import { useStore } from "apps/user-ui/src/store";
import axiosInstance from "apps/user-ui/src/utils/axiosInstance";
import {
  AlignLeft,
  ChevronDown,
  ChevronRight,
  Heart,
  ShoppingBag,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

/* Brand palette: yellow #FFD60A, black #000, white #fff */

const Badge = ({
  count,
  className = "",
}: {
  count: number;
  className?: string;
}) =>
  count > 0 ? (
    <span
      className={`absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none ${className}`}
    >
      {count > 9 ? "9+" : count}
    </span>
  ) : null;

const HeaderBottom = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const wishlist = useStore((state: any) => state.wishlist);
  const cart = useStore((state: any) => state.cart);
  const wishlistCount = wishlist?.length ?? 0;
  const cartCount = cart?.length ?? 0;

  const { user, isLoading } = useUser();
  const { data } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await axiosInstance.get("/product/api/get-categories");
      return res.data;
    },
    staleTime: 1000 * 60 * 30,
  });

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 100);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the departments menu on outside click or Escape
  useEffect(() => {
    if (!show) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShow(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShow(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [show]);

  return (
    // Fixed-height wrapper keeps the page from jumping when the bar becomes fixed
    <div className="hidden h-[64px] w-full md:block">
      <div
        className={`h-[64px] w-full border-b-2 border-[#FFD60A] bg-black ${
          isSticky ? "fixed left-0 top-0 z-[100]" : "relative"
        }`}
      >
        <div className="relative mx-auto flex h-full w-[86%] max-w-[1400px] items-center justify-between gap-6">
          {/* Departments */}
          <div ref={menuRef} className="relative flex-shrink-0">
            <button
              onClick={() => setShow((s) => !s)}
              aria-expanded={show}
              aria-haspopup="true"
              className="flex h-11 w-[240px] items-center justify-between rounded-full border-2 border-[#FFD60A] bg-[#FFD60A] px-5 font-bold text-black transition hover:border-white hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="flex items-center gap-2.5">
                <AlignLeft size={20} />
                All departments
              </span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  show ? "rotate-180" : ""
                }`}
              />
            </button>

            {show && (
              <div className="absolute left-0 top-[calc(100%+10px)] z-[999] max-h-[420px] w-[280px] overflow-y-auto rounded-2xl border-2 border-[#FFD60A] bg-black shadow-[6px_6px_0_0_#FFD60A]">
                {data?.categories?.length > 0 ? (
                  data.categories.map((cat: string, i: number) => {
                    const hasSub = data.subCategories?.[cat]?.length > 0;
                    const isExpanded = expandedCategory === cat;

                    return (
                      <div key={i}>
                        <button
                          onClick={() => {
                            if (hasSub) {
                              setExpandedCategory((prev) =>
                                prev === cat ? null : cat
                              );
                            } else {
                              setShow(false);
                              router.push(
                                `/products?category=${encodeURIComponent(cat)}`
                              );
                            }
                          }}
                          aria-expanded={hasSub ? isExpanded : undefined}
                          className={`flex w-full items-center justify-between border-b border-white/10 px-5 py-3 text-left text-sm font-semibold text-white transition-colors hover:bg-[#FFD60A] hover:text-black ${
                            isExpanded ? "bg-[#FFD60A] text-black" : ""
                          }`}
                        >
                          <span>{cat}</span>
                          {hasSub &&
                            (isExpanded ? (
                              <ChevronDown size={16} />
                            ) : (
                              <ChevronRight size={16} />
                            ))}
                        </button>

                        {isExpanded && hasSub && (
                          <div className="border-b border-white/10 bg-white/10 py-1">
                            {data.subCategories[cat].map(
                              (sub: string, j: number) => (
                                <Link
                                  key={j}
                                  href={`/products?category=${encodeURIComponent(
                                    cat
                                  )}&subcategory=${encodeURIComponent(sub)}`}
                                  onClick={() => setShow(false)}
                                  className="block py-2 pl-9 pr-4 text-sm font-medium text-white/80 transition-colors hover:bg-[#FFD60A] hover:text-black"
                                >
                                  {sub}
                                </Link>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className="px-5 py-4 text-sm text-white/60">
                    No categories found.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Navigation links */}
          <nav className="flex flex-1 items-center gap-1">
            {navItems.map((i: NavItemsTypes, index: number) => {
              const active = pathname === i.href;
              return (
                <Link
                  key={index}
                  href={i.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-[15px] font-semibold text-white transition-colors hover:bg-[#FFD60A] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                    active ? "bg-[#FFD60A] text-black" : ""
                  }`}
                >
                  {i.title}
                </Link>
              );
            })}
          </nav>

          {/* Compact account + actions, shown once the bar is fixed */}
          <div className="flex min-w-[200px] flex-shrink-0 items-center justify-end gap-3">
            {isSticky && (
              <>
                <Link
                  href={!isLoading && user ? "/profile" : "/login"}
                  className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD60A] text-sm font-bold text-black ring-2 ring-white">
                    {!isLoading && user ? (
                      user?.name?.charAt(0).toUpperCase()
                    ) : (
                      <User size={16} />
                    )}
                  </span>
                  <span className="text-sm font-bold text-white">
                    {isLoading
                      ? "..."
                      : user
                      ? user?.name?.split(" ")[0]
                      : "Sign in"}
                  </span>
                </Link>

                <Link
                  href="/wishlist"
                  aria-label={`Wishlist, ${wishlistCount} items`}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-[#FFD60A] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Heart size={20} />
                  <Badge
                    count={wishlistCount}
                    className="border-2 border-black bg-[#FFD60A] text-black"
                  />
                </Link>

                <Link
                  href="/cart"
                  aria-label={`Cart, ${cartCount} items`}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD60A] text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ShoppingBag size={18} />
                  <Badge
                    count={cartCount}
                    className="bg-black text-[#FFD60A] ring-2 ring-[#FFD60A]"
                  />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderBottom;