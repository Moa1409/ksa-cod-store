"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const { m } = useLocale();
  const mark = size === "sm" ? 36 : 44;
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="Lamsa Glow">
      <Image
        src="/logo.png"
        alt="Lamsa Glow"
        width={mark}
        height={mark}
        className="rounded-full shadow-soft"
        priority
        sizes={`${mark}px`}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-medium text-brand-plum sm:text-xl">
          Lamsa Glow
        </span>
        <span className="mt-0.5 font-latin text-[10px] font-medium uppercase tracking-[0.25em] text-ui-muted">
          {m.brand.tagline}
        </span>
      </span>
    </Link>
  );
}
