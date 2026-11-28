"use client";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  X,
  ShoppingBag,
  Heart,
  User,
  ArrowUpRight,
  Tag,
} from "lucide-react";
import { Bricolage_Grotesque } from "next/font/google";
import axiosInstance from "apps/user-ui/src/utils/axiosInstance";
import HeaderBottom from "./header-bottom";
import useUser from "apps/user-ui/src/hooks/useUser";
import { useStore } from "apps/user-ui/src/store";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

/* Brand palette: yellow #FFD60A, black #000, white #fff */

const Logo = () => (
  <Link
    href="/"
    aria-label="BrandsCorner home"
    className="flex flex-shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
  >
    <span className="flex h-10 w-10 -rotate-6 items-center justify-center rounded-xl bg-[#FFD60A] ring-2 ring-black">
      <Tag size={20} strokeWidth={2.5} className="text-black" />
    </span>
    <span
      className={`${display.className} text-[19px] font-extrabold leading-[1.05] tracking-tight text-black`}
    >
      Brands
      <br />
      Corner
    </span>
  </Link>
);

const Badge = ({
  count,
  className = "",
}: {
  count: number;
  className?: string;
}) =>
  count > 0 ? (
    <span
      className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none ${className}`}
    >
      {count > 9 ? "9+" : count}
    </span>
  ) : null;

const Header = () => {
  const { user, isLoading } = useUser();
  const wishlist = useStore((state: any) => state.wishlist);
  const cart = useStore((state: any) => state.cart);

  const wishlistCount = wishlist?.length ?? 0;
  const cartCount = cart?.length ?? 0;

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const handleSearchClick = async () => {
    if (!searchQuery.trim()) return;
    setLoadingSuggestions(true);
    try {
      const res = await axiosInstance.get(
        `/product/api/search-products?q=${encodeURIComponent(searchQuery)}`
      );
      setSuggestions(res.data.products.slice(0, 10));
    } catch (err) {
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearchClick();
    if (e.key === "Escape") {
      setSuggestions([]);
      setSearchFocused(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSuggestions([]);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSuggestions([]);
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const showDropdown =
    (suggestions.length > 0 || loadingSuggestions) && searchFocused;

  const accountHref = !isLoading && user ? "/profile" : "/login";

  return (
    <header className="w-full bg-white">
      {/* Announcement bar */}
      <div className="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-1 bg-black px-4 py-2 text-center text-[13px] font-medium text-white">
        <span>Free shipping on orders over $75</span>
        <span>
          Use code{" "}
          <span className="rounded bg-[#FFD60A] px-1.5 py-0.5 font-bold text-black">
            WELCOME20
          </span>{" "}
          for 20% off
        </span>
      </div>

      {/* Desktop header */}
      <div className="mx-auto hidden w-[86%] max-w-[1400px] items-center justify-between gap-8 py-5 md:flex">
        <Logo />

        {/* Search */}
        <div
          ref={searchRef}
          className={`relative flex-1 transition-[max-width] duration-300 ${
            searchFocused ? "max-w-3xl" : "max-w-2xl"
          }`}
        >
          <div
            className={`flex items-center overflow-hidden rounded-full border-2 border-black bg-white transition-shadow duration-200 ${
              searchFocused ? "shadow-[4px_4px_0_0_#000]" : ""
            }`}
          >
            <div className="pl-5 pr-2 text-black">
              <Search size={18} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onKeyDown={handleKeyDown}
              placeholder="Search sneakers, brands, deals"
              aria-label="Search products"
              className="flex-1 bg-transparent py-3 pr-2 text-sm font-medium text-black outline-none placeholder:text-black/45"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                aria-label="Clear search"
                className="mr-1 rounded-full p-1.5 text-black/60 transition-colors hover:bg-black/10 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
              >
                <X size={14} />
              </button>
            )}
            <button
              onClick={handleSearchClick}
              className="m-1 whitespace-nowrap rounded-full bg-[#FFD60A] px-6 py-2.5 text-sm font-bold text-black transition hover:bg-black hover:text-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Search
            </button>
          </div>

          {/* Suggestions dropdown */}
          {showDropdown && (
            <div className="absolute top-[calc(100%+10px)] z-50 w-full overflow-hidden rounded-2xl border-2 border-black bg-white shadow-[6px_6px_0_0_#000]">
              {loadingSuggestions ? (
                <div className="flex items-center gap-3 px-5 py-4">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-black"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-black/60">Searching</span>
                </div>
              ) : (
                <div className="py-2">
                  <p className="px-4 pb-2 pt-1 text-xs font-semibold text-black/50">
                    Suggestions
                  </p>
                  {suggestions.map((item) => (
                    <Link
                      href={`/product/${item.slug}`}
                      key={item.id}
                      onClick={() => {
                        setSuggestions([]);
                        setSearchQuery("");
                        setSearchFocused(false);
                      }}
                      className="group flex items-center justify-between px-4 py-2.5 transition-colors hover:bg-[#FFD60A]/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black/5 text-black transition-colors group-hover:bg-[#FFD60A]">
                          <Search size={12} />
                        </div>
                        <span className="text-sm font-medium text-black">
                          {item.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="text-black/30 transition-all group-hover:text-black"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Account + actions */}
        <div className="flex flex-shrink-0 items-center gap-3">
          <Link
            href={accountHref}
            className="group flex items-center gap-3 rounded-full py-1 pl-1 pr-4 transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD60A] text-sm font-bold text-black ring-2 ring-black">
              {!isLoading && user ? (
                user?.name?.charAt(0).toUpperCase()
              ) : (
                <User size={18} />
              )}
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] text-black/50">Hello,</span>
              <span className="block text-sm font-bold text-black">
                {isLoading
                  ? "..."
                  : user
                  ? user?.name?.split(" ")[0]
                  : "Sign in"}
              </span>
            </span>
          </Link>

          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-black transition-colors hover:bg-[#FFD60A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
          >
            <Heart size={22} />
            <Badge
              count={wishlistCount}
              className="absolute -right-0.5 -top-0.5 border-2 border-white bg-black text-[#FFD60A]"
            />
          </Link>

          <Link
            href="/cart"
            aria-label={`Cart, ${cartCount} items`}
            className="group flex items-center gap-2.5 rounded-full border-2 border-black bg-black px-5 py-2.5 text-white transition hover:bg-[#FFD60A] hover:text-black active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <ShoppingBag size={18} />
            <span className="text-sm font-bold">Cart</span>
            <Badge
              count={cartCount}
              className="bg-[#FFD60A] text-black transition-colors group-hover:bg-black group-hover:text-[#FFD60A]"
            />
          </Link>
        </div>
      </div>

      {/* Mobile header */}
      <div className="flex items-center justify-between px-4 py-3 md:hidden">
        <Logo />
        <div className="flex items-center gap-1">
          <Link
            href={accountHref}
            aria-label={user ? "Profile" : "Sign in"}
            className="rounded-full p-2.5 text-black active:bg-[#FFD60A]"
          >
            <User size={22} />
          </Link>
          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative rounded-full p-2.5 text-black active:bg-[#FFD60A]"
          >
            <Heart size={22} />
            <Badge
              count={wishlistCount}
              className="absolute right-0 top-0 !h-4 !min-w-4 border border-white bg-black !text-[9px] text-[#FFD60A]"
            />
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart, ${cartCount} items`}
            className="relative rounded-full p-2.5 text-black active:bg-[#FFD60A]"
          >
            <ShoppingBag size={22} />
            <Badge
              count={cartCount}
              className="absolute right-0 top-0 !h-4 !min-w-4 bg-[#FFD60A] !text-[9px] text-black ring-1 ring-black"
            />
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <div className="px-4 pb-3 md:hidden">
        <div className="flex items-center overflow-hidden rounded-full border-2 border-black bg-white">
          <div className="pl-4 text-black">
            <Search size={16} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search sneakers, brands, deals"
            aria-label="Search products"
            className="flex-1 bg-transparent px-3 py-2.5 text-sm font-medium text-black outline-none placeholder:text-black/45"
          />
          <button
            onClick={handleSearchClick}
            className="m-1 rounded-full bg-[#FFD60A] px-4 py-2 text-xs font-bold text-black active:bg-black active:text-white"
          >
            Go
          </button>
        </div>
      </div>

      <div className="border-t-2 border-black" />
      <HeaderBottom />
    </header>
  );
};

export default Header;