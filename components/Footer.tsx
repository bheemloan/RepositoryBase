"use client";
import Image from "next/image";
import Link from "next/link";
import { BlogSheet } from "../components/BlogSheet/BlogSheet";
import { usePathname } from "next/navigation";

/* ============ NAV DATA ============ */
const loanTypes = [
  { name: "Personal Loan", href: "/personal-loan" },
  { name: "Instant Loan", href: "/InstantLoan" },
  { name: "Business Loan", href: "/loans/business" },
  { name: "Two-Wheeler Loan", href: "/loans/two-wheeler" },
  { name: "Car Loan", href: "/loans/car" },
  { name: "Marriage Loan", href: "/loans/marriage" },
  { name: "Travel Loan", href: "/loans/travel" },
  { name: "Medical Loan", href: "/loans/medical" },
  { name: "Education Loan", href: "/loans/education" },
  { name: "Home Loan", href: "/loans/home" },
  { name: "Gold Loan", href: "/loans/gold" },
];

const resources = [
  { name: "Privacy Policy", href: "/Privacy-Policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "BheemLoan Score", href: "/BheemLoan-score" },
  { name: "BheemLoan Calculator", href: "/calculators" },
  { name: "Quick Loans", href: "/quick-loans" },
  { name: "Gold Rate Today", href: "/gold-rate" },
  { name: "Our Business Partners", href: "/partners" },
  { name: "Grievance Redressal", href: "/grievance" },
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/Contact" },
  { name: "Features", href: "/features" },
  { name: "BheemLoan App", href: "/app" },
  { name: "Testimonials", href: "/testimonials" },
];

const socials = [
  { label: "X", href: "https://twitter.com/BheemLoan", title: "Twitter" },
  {
    label: "in",
    href: "https://linkedin.com/company/BheemLoan",
    title: "LinkedIn",
  },
  { label: "f", href: "https://facebook.com/BheemLoan", title: "Facebook" },
  { label: "ig", href: "https://instagram.com/BheemLoan", title: "Instagram" },
  { label: "yt", href: "https://youtube.com/@BheemLoan", title: "YouTube" },
];

export default function Footer() {
  const pathname = usePathname();

  const blogLinkClass =
    "inline-block cursor-pointer text-xs text-slate-300/80 transition-colors duration-200 hover:translate-x-0.5 hover:text-emerald-300";

  return (
    <footer className="relative overflow-hidden rounded-t-3xl border-t border-white/10 bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-950 pt-12 pb-6 text-sm text-slate-300">
      {/* Decorative Background Glows */}
      <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-emerald-400/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-400/[0.07] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:gap-7 lg:px-8">
        {/* ============ Column 1: Brand Info & Socials ============ */}
        <div className="space-y-4">
          <Link
            href="/"
            className="flex shrink-0 items-center text-2xl font-bold tracking-wide"
          >
            <Image
              src="/images/Logo.png"
              alt="BeemLoan Logo"
              width={180}
              height={60}
              priority
            />
          </Link>

          <p className="text-xs leading-relaxed text-slate-300/80">
            With the highest loan approval rate in the industry, BheemLoan
            offers a solution to each of your financial nuances at your
            fingertips.
          </p>

          {/* Social Icons */}
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s.title}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.title}
                title={s.title}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/50 hover:bg-emerald-400/15 hover:text-emerald-300"
              >
                {s.label}
              </a>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {["100% SECURE", "TRUSTED BY MILLIONS", "AICPA SOC"].map(
              (badge) => (
                <div
                  key={badge}
                  className="rounded-md border border-white/15 bg-white/[0.08] px-2 py-1 text-center text-[9px] font-bold text-emerald-200"
                >
                  {badge}
                </div>
              ),
            )}
          </div>

          <p className="text-[11px] text-slate-400">
            An ISO 27001:2022 certified company.
          </p>
        </div>

        {/* ============ Column 2: Loan Types ============ */}
        <FooterColumn
          title="Loan Types"
          items={loanTypes}
          pathname={pathname}
        />

        {/* ============ Column 3: Resources ============ */}
        <FooterColumn title="Resources" items={resources} pathname={pathname} />

        {/* ============ Column 4: Company & Blog ============ */}
        <div>
          <FooterHeading title="Company" />

          <ul className="space-y-2.5 text-xs text-slate-300/80">
            {company.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-block transition-colors duration-200 hover:translate-x-0.5 hover:text-emerald-300 ${
                      isActive ? "font-semibold text-emerald-300" : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}

            {/* Same BlogSheet component used in Navbar */}
            <li>
              <BlogSheet className={blogLinkClass} />
            </li>
          </ul>
        </div>

        {/* ============ Column 5: Address & Widgets ============ */}
        <div className="space-y-4">
          <FooterHeading title="Address" />

          <p className="text-xs leading-relaxed text-slate-300/80">
            No: 1187, Bhagwati, 5th main, 21st Cross Rd, 7th Sector, HSR Layout,
            Bengaluru, Karnataka 560102
          </p>

          <div>
            <h4 className="mb-1 text-xs font-semibold text-white">Reach Us</h4>
            <a
              href="mailto:info@BheemLoan.com"
              className="break-all text-xs text-emerald-300 transition-colors hover:text-emerald-200 hover:underline"
            >
              info@BheemLoan.com
            </a>
          </div>

          {/* Side Banner Cards */}
          <div className="space-y-3 pt-2">
            <Link
              href="/credit-score"
              className="group flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/[0.08] p-3 transition-all duration-300 hover:border-emerald-300/40 hover:bg-emerald-400/10"
            >
              <span className="text-[10px] font-bold uppercase leading-relaxed text-white">
                Check Your
                <span className="block text-emerald-300">
                  Free Credit Score
                </span>
              </span>

              <div className="h-4 w-8 shrink-0 rounded-t-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400" />
            </Link>

            <Link
              href="/gold-rate"
              className="group flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/[0.08] p-3 transition-all duration-300 hover:border-emerald-300/40 hover:bg-emerald-400/10"
            >
              <span className="text-xs font-bold uppercase text-white transition-colors group-hover:text-emerald-300">
                Gold Rate Today
              </span>
              <span className="text-xl">🪙</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ============ Bottom Copyright Strip ============ */}
      <div className="relative mt-12 border-t border-white/10 px-4 pt-5 text-center text-[10px] leading-relaxed text-slate-400 sm:text-xs">
        <p>
          CIN No: U74300KA2019PTC127853 | © {new Date().getFullYear()} BheemLoan
          Services Pvt. Ltd. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

/* ============ REUSABLE FOOTER HEADING ============ */
function FooterHeading({ title }: { title: string }) {
  return (
    <h3 className="mb-3 inline-block border-b-2 border-emerald-400/80 pb-1 text-base font-semibold text-white">
      {title}
    </h3>
  );
}

/* ============ REUSABLE FOOTER COLUMN ============ */
function FooterColumn({
  title,
  items,
  pathname,
}: {
  title: string;
  items: { name: string; href: string }[];
  pathname: string;
}) {
  return (
    <div>
      <FooterHeading title={title} />

      <ul className="space-y-2.5 text-xs text-slate-300/80">
        {items.map((item) => {
          const isActive = pathname === item.href;

          return (
            <li key={item.name}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-block transition-colors duration-200 hover:translate-x-0.5 hover:text-emerald-300 ${
                  isActive ? "font-semibold text-emerald-300" : ""
                }`}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
