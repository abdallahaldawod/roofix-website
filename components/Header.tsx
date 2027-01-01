"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CTAButton from "./CTAButton";
import TrackedPhoneLink from "./TrackedPhoneLink";

const PHONE = "0497 777 755";
const PHONE_HREF = "tel:0497777755";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.5rem]">
          <Link href="/home" className="shrink-0" onClick={() => setOpen(false)}>
            <Image src="/logo-mark.png" alt="Roofix Roofing & Gutters, home" width={1000} height={304} sizes="200px" className="h-11 w-auto lg:h-14" priority />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent(href) ? "page" : undefined}
                className={`py-2 font-semibold ${isCurrent(href) ? "link" : "decoration-accent decoration-[3px] underline-offset-[6px] hover:underline"}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <TrackedPhoneLink href={PHONE_HREF} location="header" className="hidden py-2 text-lg font-bold tabular-nums sm:block">
              {PHONE}
            </TrackedPhoneLink>
            <CTAButton href="/contact" label="Get a free quote" trackQuoteLocation="header" className="hidden lg:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 font-semibold lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close" : "Menu"}
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden>
                <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 17h18"} />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg lg:hidden" aria-label="Mobile">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(href) ? "page" : undefined}
                className={`display block border-t border-line px-5 py-4 text-2xl ${isCurrent(href) ? "bg-accent" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Call and quote stay in reach on phones, except on the form itself. */}
      {pathname !== "/contact" && (
        <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 bg-ink pb-[env(safe-area-inset-bottom)] text-white md:hidden">
          <TrackedPhoneLink href={PHONE_HREF} location="header_mobile" className="flex min-h-14 items-center justify-center font-semibold">
            Call now
          </TrackedPhoneLink>
          <CTAButton href="/contact" label="Free quote" trackQuoteLocation="header_mobile" className="min-h-14 rounded-none" />
        </div>
      )}
    </>
  );
}
