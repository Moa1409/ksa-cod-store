import Image from "next/image";
import { cn } from "@/lib/utils";

export type MediaAspect = "square" | "wide" | "portrait" | "hero";

const aspectClass: Record<MediaAspect, string> = {
  square: "aspect-square",
  wide: "aspect-[1024/764]",
  portrait: "aspect-[4/5]",
  hero: "aspect-video",
};

export function Media({
  label,
  aspect = "portrait",
  className,
  src,
  fit = "cover",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px",
}: {
  label: string;
  aspect?: MediaAspect;
  className?: string;
  emoji?: string;
  src?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  sizes?: string;
}) {
  const hasImage = Boolean(src);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#E6D8C8] bg-[#F6F0E6]",
        aspectClass[aspect],
        className,
      )}
      role="img"
      aria-label={label}
    >
      {hasImage ? (
        <Image
          src={src as string}
          alt={label}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          decoding="async"
          className={cn(fit === "contain" ? "object-contain" : "object-cover object-center")}
          sizes={sizes}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(180deg,#FBF7F1_0%,#F3E8D8_100%)] p-6 text-center">
          <div className="w-full max-w-[14rem]">
            <div className="mx-auto mb-5 h-px w-12 bg-[#C4A35A]/80" />
            <div className="font-display text-xl font-semibold leading-snug tracking-wide text-[#3C2A24]/75">
              {label}
            </div>
            <div className="mt-3 text-[10px] uppercase tracking-[0.28em] text-[#3C2A24]/40">
              Lamsa Glow
            </div>
            <div className="mx-auto mt-5 h-px w-12 bg-[#C4A35A]/50" />
          </div>
        </div>
      )}
    </div>
  );
}
