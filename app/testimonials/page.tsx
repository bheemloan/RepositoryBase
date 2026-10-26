"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Star,
  Quote,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Users,
  HeartHandshake,
  ChevronDown,
} from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "New Delhi",
    initials: "PS",
    color: "bg-emerald-100 text-emerald-700",
    rating: 5,
    category: "Personal Finance",
    title: "Easy to understand",
    review:
      "The website made it easier for me to explore loan options and understand the important details before deciding what to do next.",
  },
  {
    name: "Rahul Verma",
    location: "Gurugram",
    initials: "RV",
    color: "bg-blue-100 text-[#0a2a4a]",
    rating: 5,
    category: "Loan Information",
    title: "A helpful experience",
    review:
      "I liked having loan information and financial tools together in one place. It helped me compare the details more comfortably.",
  },
  {
    name: "Neha Gupta",
    location: "Jaipur",
    initials: "NG",
    color: "bg-emerald-100 text-emerald-700",
    rating: 5,
    category: "Financial Tools",
    title: "Useful financial tools",
    review:
      "The calculator section is useful for estimating monthly payments. The layout is simple, and finding the information I needed was easy.",
  },
  {
    name: "Amit Kumar",
    location: "Chandigarh",
    initials: "AK",
    color: "bg-blue-100 text-[#0a2a4a]",
    rating: 4,
    category: "Website Experience",
    title: "Simple navigation",
    review:
      "The website is straightforward to navigate. I could explore different loan categories without getting lost in complicated menus.",
  },
  {
    name: "Anjali Singh",
    location: "Lucknow",
    initials: "AS",
    color: "bg-emerald-100 text-emerald-700",
    rating: 5,
    category: "Loan Information",
    title: "Information in one place",
    review:
      "Having loan-related information together made my research more convenient. I could review details and explore my options at my own pace.",
  },
  {
    name: "Vikash Mehta",
    location: "Noida",
    initials: "VM",
    color: "bg-blue-100 text-[#0a2a4a]",
    rating: 5,
    category: "Financial Planning",
    title: "Helpful for planning",
    review:
      "The financial tools give me a starting point for planning repayments and understanding costs before contacting a lender.",
  },
];

const filters = [
  "All Reviews",
  "Loan Information",
  "Financial Tools",
  "Website Experience",
];

export default function TestimonialsPage() {
  const [activeFilter, setActiveFilter] = useState("All Reviews");
  const [showAll, setShowAll] = useState(false);

  const filteredTestimonials =
    activeFilter === "All Reviews"
      ? testimonials
      : testimonials.filter((item) => item.category === activeFilter);

  const visibleTestimonials = showAll
    ? filteredTestimonials
    : filteredTestimonials.slice(0, 6);

  return (
    <main className="overflow-hidden bg-white text-slate-700">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
              <HeartHandshake size={14} />
              Customer Experiences
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
              Real Experiences.
              <span className="mt-1 block bg-gradient-to-r from-[#0a2a4a] to-emerald-600 bg-clip-text text-transparent">
                Better Financial Choices.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Discover how people explore loan information, use financial tools
              and make more informed decisions with BheemLoan.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#customer-reviews"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0a1535] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700"
              >
                Explore Reviews
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
              >
                Visit BheemLoan
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-slate-600 sm:text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-600" />
                Clear information
              </span>
              <span className="flex items-center gap-2">
                <MessageCircle size={16} className="text-emerald-600" />
                Helpful tools
              </span>
            </div>
          </div>

          {/* DECORATIVE REVIEW PANEL */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Quote size={23} />
                </div>
                <div className="flex gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>

              <h2 className="mt-5 text-xl font-extrabold text-[#0a1535] sm:text-2xl">
                Every Experience Matters
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                We aim to make exploring financial information simpler, clearer
                and more convenient.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#0a2a4a]">
                    <Users size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0a1535]">
                      Customer-first approach
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Information designed for easy exploration
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-emerald-700">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0a1535]">
                      Informed decisions
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Review details before choosing a lender
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="px-4 py-8 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              title: "Experiences",
              description: "Different perspectives and needs",
            },
            {
              icon: ShieldCheck,
              title: "Transparency",
              description: "Understand the details first",
            },
            {
              icon: HeartHandshake,
              title: "Convenience",
              description: "Explore at your own pace",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`flex items-center gap-3 rounded-xl border p-4 ${
                  index === 1
                    ? "border-emerald-100 bg-emerald-50/70"
                    : "border-blue-100 bg-blue-50/60"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    index === 1
                      ? "bg-white text-emerald-700"
                      : "bg-white text-[#0a2a4a]"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0a1535]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TESTIMONIAL CARDS */}
      <section
        id="customer-reviews"
        className="bg-slate-50/70 px-4 py-10 sm:px-8 sm:py-14 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
                Testimonials
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
                What Our Customers Say
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Explore experiences related to loan information and financial
                planning.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MessageCircle size={15} className="text-emerald-600" />
              Customer feedback
            </div>
          </div>

          {/* FILTER BUTTONS */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setShowAll(false);
                }}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                  activeFilter === filter
                    ? "border-[#0a1535] bg-[#0a1535] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTestimonials.map((item) => (
              <article
                key={item.name}
                className="flex h-full flex-col rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${item.color}`}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0a1535]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <Quote
                    size={21}
                    className="shrink-0 text-emerald-200"
                    fill="currentColor"
                  />
                </div>

                <div
                  className="mt-4 flex gap-0.5 text-amber-400"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={13}
                      fill={star <= item.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>

                <h4 className="mt-3 text-sm font-bold text-[#0a1535]">
                  {item.title}
                </h4>

                <p className="mt-2 flex-1 text-xs leading-6 text-slate-600">
                  “{item.review}”
                </p>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                    {item.category}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredTestimonials.length === 0 && (
            <p className="mt-6 text-center text-sm text-slate-500">
              No reviews found in this category.
            </p>
          )}

          {filteredTestimonials.length > 6 && (
            <div className="mt-7 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-5 py-2.5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
              >
                {showAll ? "Show Less" : "View More Reviews"}
                <ChevronDown
                  size={16}
                  className={showAll ? "rotate-180" : ""}
                />
              </button>
            </div>
          )}

          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            Note: Replace the sample testimonial content above with genuine,
            authorized customer feedback before publishing.
          </p>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 px-5 py-9 text-center sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border-[24px] border-white/5" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <HeartHandshake size={23} />
            </div>

            <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              Start Exploring with BheemLoan
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-100/80">
              Explore loan options and financial tools to help you make more
              informed financial decisions.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/loans/personal"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
              >
                Explore Loans
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
