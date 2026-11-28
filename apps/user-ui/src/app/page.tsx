"use client";

import React from "react";
import Link from "next/link";
import { PackageOpen } from "lucide-react";
import Hero from "../shared/modules/hero";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../utils/axiosInstance";
import ProductCard from "../shared/components/cards/product-card";
import ShopCard from "../shared/components/cards/shop.card";
import { useAuthStore } from "../store/authStore";

/* Brand palette: black #000, yellow #FFD60A, white #fff */

const GRID =
  "grid grid-cols-1 gap-5 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5";

const CardSkeleton = () => (
  <div className="animate-pulse rounded-3xl bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
    <div className="aspect-square rounded-2xl bg-[#f0f0f0]" />
    <div className="space-y-2.5 px-2 pb-2 pt-4">
      <div className="h-4 w-2/3 rounded-full bg-[#f0f0f0]" />
      <div className="h-3 w-full rounded-full bg-[#f0f0f0]" />
      <div className="h-3 w-1/2 rounded-full bg-[#f0f0f0]" />
      <div className="flex items-center justify-between pt-3">
        <div className="h-5 w-16 rounded-full bg-[#f0f0f0]" />
        <div className="h-10 w-10 rounded-full bg-[#f0f0f0]" />
      </div>
    </div>
  </div>
);

type SectionProps = {
  title: string;
  subtitle?: string;
  href?: string;
  dark?: boolean;
  loading?: boolean;
  error?: boolean;
  empty?: boolean;
  emptyText?: string;
  onRetry?: () => void;
  children?: React.ReactNode;
};

const Section = ({
  title,
  subtitle,
  href,
  dark,
  loading,
  error,
  empty,
  emptyText = "Nothing here yet. Check back soon.",
  onRetry,
  children,
}: SectionProps) => (
  <section className={dark ? "bg-black py-14 md:py-16" : "py-10 md:py-12"}>
    <div className="mx-auto w-[90%] md:w-[80%]">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <h2
            className={`text-3xl font-extrabold tracking-tight md:text-4xl ${
              dark ? "text-white" : "text-black"
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mt-1.5 text-base ${
                dark ? "text-white/60" : "text-black/60"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        {href && (
          <Link
            href={href}
            className={`flex-shrink-0 rounded-full border-2 px-5 py-2 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              dark
                ? "border-white text-white hover:border-[#FFD60A] hover:bg-[#FFD60A] hover:text-black focus-visible:outline-white"
                : "border-black text-black hover:bg-[#FFD60A] focus-visible:outline-black"
            }`}
          >
            View all
          </Link>
        )}
      </div>

      {loading ? (
        <div className={GRID}>
          {Array.from({ length: 10 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-current/20 bg-white px-6 py-12 text-center">
          <p className="text-base font-medium text-black">
            We couldn’t load this section.
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="rounded-full bg-black px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#FFD60A] hover:text-black"
            >
              Try again
            </button>
          )}
        </div>
      ) : empty ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-white px-6 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFD60A] text-black">
            <PackageOpen size={26} />
          </span>
          <p className="text-base font-medium text-black/70">{emptyText}</p>
        </div>
      ) : (
        <div className={GRID}>{children}</div>
      )}
    </div>
  </section>
);

const Page = () => {
  const { isLoggedIn } = useAuthStore();

  const {
    data: products,
    isLoading,
    isError,
    refetch: refetchSuggested,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await axiosInstance.get(
        "/recommendation/api/get-recommendation-products"
      );
      return res.data.recommendations;
    },
    staleTime: 1000 * 60 * 2,
    enabled: isLoggedIn, // suggestions are only shown to signed-in users
  });

  const {
    data: latestProducts,
    isLoading: latestLoading,
    isError: latestError,
    refetch: refetchLatest,
  } = useQuery({
    queryKey: ["latest-products"],
    queryFn: async () => {
      const res = await axiosInstance.get(
        "/product/api/get-all-products?page=1&limit=10&type=latest"
      );
      return res.data.products;
    },
    staleTime: 1000 * 60 * 2,
  });

  const {
    data: shops,
    isLoading: shopLoading,
    isError: shopError,
    refetch: refetchShops,
  } = useQuery({
    queryKey: ["shops"],
    queryFn: async () => {
      const res = await axiosInstance.get("/product/api/top-shops");
      return res.data.shops;
    },
    staleTime: 1000 * 60 * 2,
  });

  const {
    data: offers,
    isLoading: offersLoading,
    isError: offersError,
    refetch: refetchOffers,
  } = useQuery({
    queryKey: ["offers"],
    queryFn: async () => {
      const res = await axiosInstance.get(
        "/product/api/get-all-events?page=1&limit=10"
      );
      return res.data.events;
    },
    staleTime: 1000 * 60 * 2,
  });

  return (
    <div className="bg-[#f5f5f5]">
      <Hero />

      {isLoggedIn && (
        <Section
          title="Suggested for you"
          subtitle="Picked from what you’ve been browsing."
          loading={isLoading}
          error={isError}
          empty={products?.length === 0}
          emptyText="No suggestions yet. Browse a few products and we’ll pick some for you."
          onRetry={() => refetchSuggested()}
        >
          {products?.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Section>
      )}

      <Section
        title="Latest products"
        subtitle="Fresh drops, just in."
        href="/products"
        loading={latestLoading}
        error={latestError}
        empty={latestProducts?.length === 0}
        emptyText="No products available yet."
        onRetry={() => refetchLatest()}
      >
        {latestProducts?.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Section>

      <Section
        title="Top shops"
        subtitle="The sellers shoppers love most."
        loading={shopLoading}
        error={shopError}
        empty={shops?.length === 0}
        emptyText="No shops available yet."
        onRetry={() => refetchShops()}
      >
        {shops?.map((shop: any) => (
          <ShopCard key={shop.id} shop={shop} />
        ))}
      </Section>

      <Section
        dark
        title="Top offers"
        subtitle="Limited-time deals. Grab them before they end."
        loading={offersLoading}
        error={offersError}
        empty={offers?.length === 0}
        emptyText="No offers running right now."
        onRetry={() => refetchOffers()}
      >
        {offers?.map((product: any) => (
          <ProductCard key={product.id} product={product} isEvent={true} />
        ))}
      </Section>
    </div>
  );
};

export default Page;