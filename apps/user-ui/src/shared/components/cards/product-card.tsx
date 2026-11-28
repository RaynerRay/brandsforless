"use client";
import Link from "next/link";
import React, { useEffect, useState, useCallback } from "react";
import Ratings from "../ratings";
import { Eye, Heart, ShoppingBag, Check, Clock } from "lucide-react";
import ProductDetailsCard from "./product-details.card";
import { useStore } from "apps/user-ui/src/store";
import useUser from "apps/user-ui/src/hooks/useUser";
import useLocationTracking from "apps/user-ui/src/hooks/useLocationTracking";
import useDeviceTracking from "apps/user-ui/src/hooks/useDeviceTracking";

/* Brand palette: black #000, yellow #FFD60A, white #fff */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1635405074683-96d6921a2a68?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGVjb21tZXJjZXxlbnwwfHwwfHx8MA%3D%3D";

const ProductCard = ({
  product,
  isEvent,
}: {
  product: any;
  isEvent?: boolean;
}) => {
  const [timeLeft, setTimeLeft] = useState("");
  const [open, setOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>(
    product?.images?.[0]?.url || FALLBACK_IMAGE
  );
  const [cartNotification, setCartNotification] = useState(false);

  const { user } = useUser();
  const location = useLocationTracking();
  const deviceInfo = useDeviceTracking();
  const addToCart = useStore((state: any) => state.addToCart);
  const addToWishlist = useStore((state: any) => state.addToWishlist);
  const removeFromWishlist = useStore((state: any) => state.removeFromWishlist);
  const wishlist = useStore((state: any) => state.wishlist);
  const cart = useStore((state: any) => state.cart);
  const isWishlisted = !!wishlist?.some((item: any) => item.id === product.id);
  const isInCart = !!cart?.some((item: any) => item.id === product.id);
  const outOfStock = product?.stock === 0;

  const discount =
    product?.regular_price && product?.sale_price
      ? Math.round(
          ((product.regular_price - product.sale_price) /
            product.regular_price) *
            100
        )
      : null;

  const tag =
    discount && discount > 0
      ? `-${discount}%`
      : product?.stock <= 5 && product?.stock > 0
      ? `Only ${product.stock} left`
      : null;

  const description: string | undefined =
    product?.short_description || product?.description;

  useEffect(() => {
    if (isEvent && product?.ending_date) {
      const update = () => {
        const diff = new Date(product.ending_date).getTime() - Date.now();
        if (diff <= 0) {
          setTimeLeft("Expired");
          return;
        }
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      };
      update();
      const interval = setInterval(update, 60000);
      return () => clearInterval(interval);
    }
  }, [isEvent, product?.ending_date]);

  const handleAddToCart = useCallback(() => {
    if (isInCart || outOfStock) return;
    addToCart({ ...product, quantity: 1 }, user, location, deviceInfo);
    setCartNotification(true);
    setTimeout(() => setCartNotification(false), 2500);
  }, [isInCart, outOfStock, product, user, location, deviceInfo, addToCart]);

  const handleWishlist = () =>
    isWishlisted
      ? removeFromWishlist(product.id, user, location, deviceInfo)
      : addToWishlist({ ...product, quantity: 1 }, user, location, deviceInfo);

  return (
    <>
      <div className="group relative flex w-full flex-col rounded-3xl border border-black/5 bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        {/* Added-to-cart toast */}
        <div
          role="status"
          aria-live="polite"
          className={`absolute left-1/2 top-5 z-50 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-black px-3.5 py-2 text-xs font-bold text-white shadow-xl transition-all duration-300 ${
            cartNotification
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0"
          }`}
        >
          <Check size={14} strokeWidth={3} className="shrink-0 text-[#FFD60A]" />
          Added to cart
        </div>

        {/* Image */}
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#f5f5f5]">
          <Link href={`/product/${product?.slug}`} aria-label={product?.title}>
            <img
              src={imgSrc}
              alt={product?.title}
              className="h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-105"
              onError={() => setImgSrc(FALLBACK_IMAGE)}
            />
          </Link>

          {tag && (
            <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#FFD60A] px-3 py-1 text-xs font-bold text-black">
              {tag}
            </span>
          )}

          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              onClick={handleWishlist}
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black shadow-sm backdrop-blur transition hover:scale-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
            >
              <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            {/* Quick view: always visible on touch, appears on hover on desktop */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Quick view"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black shadow-sm backdrop-blur transition hover:scale-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black md:translate-x-2 md:opacity-0 md:group-focus-within:translate-x-0 md:group-focus-within:opacity-100 md:group-hover:translate-x-0 md:group-hover:opacity-100"
            >
              <Eye size={16} />
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
          <Link href={`/product/${product?.slug}`}>
            <h3 className="line-clamp-1 text-lg font-bold leading-snug text-black">
              {product?.title}
            </h3>
          </Link>

          {description ? (
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-black/60">
              {description}
            </p>
          ) : (
            <Link
              href={`/shop/${product?.Shop?.id}`}
              className="mt-0.5 w-fit text-sm text-black/55 transition-colors hover:text-black hover:underline"
            >
              {product?.Shop?.name}
            </Link>
          )}

          <div className="mt-2">
            <Ratings rating={product?.ratings} />
          </div>

          {isEvent && timeLeft && timeLeft !== "Expired" && (
            <div className="mt-3 flex w-fit items-center gap-1.5 rounded-full bg-black px-3 py-1.5">
              <Clock size={12} className="shrink-0 text-[#FFD60A]" />
              <span className="text-xs font-bold text-[#FFD60A]">
                {timeLeft} left
              </span>
            </div>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold tracking-tight text-black">
                ${product?.sale_price}
              </span>
              {product?.regular_price > product?.sale_price && (
                <span className="text-sm text-black/40 line-through">
                  ${product?.regular_price}
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isInCart || outOfStock}
              aria-label={
                isInCart ? "In cart" : outOfStock ? "Out of stock" : "Add to cart"
              }
              title={
                isInCart ? "In cart" : outOfStock ? "Out of stock" : "Add to cart"
              }
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                isInCart
                  ? "cursor-default bg-[#FFD60A] text-black"
                  : outOfStock
                  ? "cursor-not-allowed bg-black/5 text-black/30"
                  : "bg-black text-white hover:bg-[#FFD60A] hover:text-black"
              }`}
            >
              {isInCart ? (
                <Check size={17} strokeWidth={3} />
              ) : (
                <ShoppingBag size={17} />
              )}
            </button>
          </div>
        </div>
      </div>

      {open && <ProductDetailsCard data={product} setOpen={setOpen} />}
    </>
  );
};

export default ProductCard;