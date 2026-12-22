import Image from "next/image";
import Link from "next/link";
import { PRODUCT } from "@/lib/brand";

const SYMBOL = "/brand/aptilune-emblem.png";
/** Copies stacked behind the emblem, each a little lower and darker: its solid 3D edge. */
const DEPTH = [4, 3, 2, 1];

/**
 * The symbol (coral moon, mint path, gold star) as a small 3D object, with the name beside it.
 * The emblem has an extruded edge in deeper shades of its own colours, a glossy highlight and a
 * soft shadow, and lifts a little on hover. It is drawn from a sharp 512-pixel file, served as is,
 * and never tilted, so it stays crisp. Its size follows the font size.
 */
export function Logo({ className = "text-[1.6rem]" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${PRODUCT} home`}
      className={`logo inline-flex shrink-0 items-center gap-[0.3em] leading-none font-extrabold tracking-[-0.04em] text-ink ${className}`}
    >
      <span className="logo-emblem" aria-hidden="true">
        {DEPTH.map((d) => (
          <Image
            key={d}
            src={SYMBOL}
            width={512}
            height={512}
            alt=""
            loading="eager"
            unoptimized
            className="logo-layer"
            style={{ "--d": d } as React.CSSProperties}
          />
        ))}
        <Image src={SYMBOL} width={512} height={512} alt="" loading="eager" unoptimized className="logo-face" />
        <span className="logo-gloss" style={{ maskImage: `url(${SYMBOL})`, WebkitMaskImage: `url(${SYMBOL})` }} />
      </span>
      <span>{PRODUCT}</span>
    </Link>
  );
}
