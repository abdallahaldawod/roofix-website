import Link from "next/link";
import Image from "next/image";
import TrackedPhoneLink from "./TrackedPhoneLink";

const PHONE = "0497 777 755";
const EMAIL = "info@roofix.com.au";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const item = "inline-flex min-h-11 items-center hover:underline decoration-accent decoration-2 underline-offset-4";

export default function Footer() {
  return (
    <footer className="on-dark bg-ink pb-20 text-white md:pb-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1.2fr_1.2fr]">
        <div>
          <Link href="/home" className="inline-block">
            <Image src="/logo-light.png" alt="Roofix Roofing & Gutters, home" width={750} height={225} sizes="220px" className="h-16 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-neutral-300">
            We&apos;ve got you covered. Licensed, insured roofing and gutters across Sydney.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={item}>{label}</Link>
          ))}
        </nav>
        <div className="flex flex-col items-start">
          <TrackedPhoneLink href={`tel:${PHONE.replace(/\s/g, "")}`} location="footer" className={`${item} text-xl font-bold`}>
            {PHONE}
          </TrackedPhoneLink>
          <a href={`mailto:${EMAIL}`} className={item}>{EMAIL}</a>
          <a href="https://www.facebook.com/RoofixRoofingAndGutters" target="_blank" rel="noopener noreferrer" className={item}>Facebook</a>
        </div>
        <div className="flex flex-col items-start text-neutral-300">
          <a href="https://verify.licence.nsw.gov.au/details/Contractor%20Licence/1-3ZYKA9Z" target="_blank" rel="noopener noreferrer" className={item}>
            NSW licence 399493C
          </a>
          <a href="https://abr.business.gov.au/ABN/View?abn=53653752651" target="_blank" rel="noopener noreferrer" className={item}>
            ABN 53 653 752 651
          </a>
        </div>
      </div>
      <div className="wrap text-sm text-neutral-300">
        <p className="border-t border-neutral-700 py-6">© {new Date().getFullYear()} Roofix Roofing &amp; Gutters. All rights reserved.</p>
      </div>
    </footer>
  );
}
