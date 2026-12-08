"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ProductCondition } from "../ui/badge";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { MissingImagePlaceholder } from "./missing-image-placeholder";

export type ProductCardProps = {
  imageSrc?: string;
  imageAlt: string;
  title: string;
  price: number;
  condition: ProductCondition;
  location: string;
  storeName?: string;
  onAddToCart?: () => void;
  onRemoveFromCart?: () => void;
  href?: string;
};

const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function ProductCard({
  imageSrc,
  imageAlt,
  title,
  price,
  condition,
  location,
  storeName = "Student Store",
  onAddToCart,
  onRemoveFromCart,
  href,
}: ProductCardProps) {
  const [addedToCart, setAddedToCart] = useState(false);

  function handleAddToCart() {
    if (addedToCart) {
      onRemoveFromCart?.();
      setAddedToCart(false);
      return;
    }

    onAddToCart?.();
    setAddedToCart(true);
  }

  return (
    <Card className="group flex h-full flex-col">
      <div className="relative aspect-square w-full overflow-hidden bg-subtle">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={480}
            height={480}
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className="size-full object-cover"
          />
        ) : (
          <MissingImagePlaceholder name={imageAlt} className="absolute inset-0" />
        )}
        <div className="absolute left-3 top-3">
          <Badge condition={condition} />
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          aria-pressed={addedToCart}
          aria-label={addedToCart ? `Remove ${title} from cart` : `Add ${title} to cart`}
          className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-surface text-foreground shadow-card transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:text-primary"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill={addedToCart ? "currentColor" : "none"}
            className="size-5"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M20.8 8.8c0 4.2-8.8 10.1-8.8 10.1S3.2 13 3.2 8.8A4.3 4.3 0 0 1 12 6.5a4.3 4.3 0 0 1 8.8 2.3Z" />
          </svg>
        </button>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:gap-3 sm:p-5">
        {href ? (
          <h3>
            <Link
              href={href}
              className="line-clamp-2 min-h-10 rounded-sm text-sm font-semibold leading-5 text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {title}
            </Link>
          </h3>
        ) : (
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-foreground">
            {title}
          </h3>
        )}
        <p className="text-lg font-bold leading-6 text-primary sm:text-xl sm:leading-7">
          {nairaFormatter.format(price)}
        </p>
        <p className="flex min-w-0 items-center gap-1 text-xs leading-4 text-muted">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="size-3 shrink-0"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M3 10h18M5 10v9h14v-9M4 10l2-5h12l2 5M9 19v-5h6v5" />
          </svg>
          <span className="min-w-0 break-words">{storeName}</span>
          <svg
            aria-label="Verified store"
            role="img"
            viewBox="0 0 24 24"
            fill="none"
            className="size-3 shrink-0 text-primary"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </p>
        <div className="mt-auto flex min-w-0 flex-wrap items-center gap-1 border-t border-border pt-3 text-xs leading-4 text-muted">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="size-3 shrink-0"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span className="min-w-0 shrink-0 whitespace-nowrap">{location}</span>
          {href && (
            <Link
              href={href}
              className="ml-auto inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-sm text-xs font-medium leading-4 text-primary hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View Product
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}
