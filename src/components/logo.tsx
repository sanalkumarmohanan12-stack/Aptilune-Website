import Image from "next/image";
import Link from "next/link";
import { PRODUCT } from "@/lib/brand";

/** The flat mark: a red moon, a green learning path and a yellow star, in the site's bold colours. */
const SYMBOL = "/brand/aptilune-mark.png";

/**
 * The symbol with the name beside it. Flat and bold, like the rest of the site: no gradients, no
 * 3D edge. It lifts a little on hover. Drawn from a sharp 512-pixel file served as is, so it stays
 * crisp; its size follows the font size.
 */
export function Logo({ className = "text-[1.6rem]" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${PRODUCT} home`}
      className={`logo inline-flex shrink-0 items-center gap-[0.3em] leading-none font-extrabold tracking-[-0.04em] ${className}`}
    >
      <span className="logo-emblem" aria-hidden="true">
        <Image src={SYMBOL} width={512} height={512} alt="" loading="eager" unoptimized />
      </span>
      <span>{PRODUCT}</span>
    </Link>
  );
}
