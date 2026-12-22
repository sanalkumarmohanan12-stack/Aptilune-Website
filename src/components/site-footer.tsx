import Link from "next/link";
import { DESCRIPTION, PRODUCT, SIGN_IN_URL, TOUR_URL } from "@/lib/brand";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/#features", label: "Features" },
      { href: "/#try", label: "Try a lesson" },
      { href: TOUR_URL, label: "Product tour" },
    ],
  },
  {
    title: "Who it’s for",
    links: [
      { href: "/#examples", label: "Companies" },
      { href: "/#examples", label: "Schools and universities" },
      { href: "/#examples", label: "Training providers" },
    ],
  },
  {
    title: "Get started",
    links: [
      { href: "/#demo", label: "Book a demo" },
      { href: "/#faq", label: "FAQ" },
      { href: SIGN_IN_URL, label: "Sign in" },
    ],
  },
];

/** The foot of every page: what the product is and where to go next. */
export function SiteFooter() {
  return (
    <footer className="block-navy pt-16 pb-8">
      <div className="wrap">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Logo className="text-[2.75rem]" />
            <p className="mt-4 leading-relaxed text-muted">{DESCRIPTION}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h2 className="text-sm font-semibold">{c.title}</h2>
                <ul className="mt-4 grid gap-3 text-[0.9375rem] text-muted">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <span>© 2026 {PRODUCT}. All rights reserved.</span>
          <a href={SIGN_IN_URL} className="hover:text-ink">
            Sign in to your academy →
          </a>
        </div>
      </div>
    </footer>
  );
}
