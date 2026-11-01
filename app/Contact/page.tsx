"use client";

import { useState } from "react";

type TabType = "contact" | "partner";

export default function ContactPage() {
  const [tab, setTab] = useState<TabType>("contact");
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [partnerForm, setPartnerForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    partnerType: "",
    city: "",
    message: "",
  });

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10";

  const labelClass = "mb-1.5 block text-xs font-semibold text-slate-700";

  const cardClass =
    "rounded-2xl border border-emerald-100 bg-white/85 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/5";

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactSubmitted(true);

    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

  const handlePartnerSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPartnerSubmitted(true);

    setTimeout(() => {
      setPartnerSubmitted(false);
      setPartnerForm({
        companyName: "",
        contactPerson: "",
        email: "",
        phone: "",
        website: "",
        partnerType: "",
        city: "",
        message: "",
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: "📞",
      title: "Call Us",
      value: "+91 1800-123-4567",
      sub: "Mon-Sat, 9 AM - 9 PM",
      color: "from-[#0a1535] to-[#142b50]",
    },
    {
      icon: "✉️",
      title: "Email Us",
      value: "support@BheemLoan.com",
      sub: "We reply within 24 hours",
      color: "from-emerald-500 to-emerald-700",
    },
    {
      icon: "📍",
      title: "Visit Office",
      value: "HSR Layout, Bengaluru",
      sub: "Karnataka 560102",
      color: "from-[#0a1535] to-emerald-700",
    },
    {
      icon: "💬",
      title: "Live Chat",
      value: "Available 24/7",
      sub: "Instant support",
      color: "from-emerald-600 to-teal-700",
    },
  ];

  const faqs = [
    {
      q: "How quickly will I get a response?",
      a: "We typically respond within 24 hours on business days. For urgent queries, call our helpline.",
    },
    {
      q: "Can I visit your office without an appointment?",
      a: "Yes, you're welcome during working hours. For faster service, we recommend booking a slot.",
    },
    {
      q: "Do you have customer support in regional languages?",
      a: "Yes, we support Hindi, English, Tamil, Telugu, Kannada, and Marathi.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 font-sans text-slate-800">
      {/* SMARTLINK STYLE ANIMATED BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-300/25 blur-[100px] animate-float" />

        <div className="absolute -right-20 top-[30%] h-80 w-80 rounded-full bg-blue-300/20 blur-[110px] animate-float-delay" />

        <div className="absolute bottom-0 left-[30%] h-72 w-72 rounded-full bg-emerald-200/30 blur-[100px] animate-float" />

        <div className="absolute right-[25%] top-[65%] h-52 w-52 rounded-full bg-[#0a1535]/10 blur-[100px] animate-float-delay" />
      </div>

      {/* PAGE CONTENT */}
      <div className="relative z-10">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-emerald-100/70 bg-gradient-to-br from-blue-50/70 via-white/80 to-emerald-50/70 px-4 py-16 sm:px-8 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-7xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur-md">
              <span>📬</span> We're here to help
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
              Get in{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-[#0a1535] bg-clip-text text-transparent">
                Touch
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Have a question about loans, EMIs, or your account? Or want to
              partner with us? Reach out — we're all ears.
            </p>

            <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-[#0a1535] to-emerald-500" />
          </div>
        </section>

        {/* CONTACT INFORMATION CARDS */}
        <section className="relative px-4 py-10 sm:px-8 lg:px-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className={`${cardClass} p-5 hover:-translate-y-1`}
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-2xl shadow-md`}
                >
                  {item.icon}
                </div>

                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  {item.title}
                </p>

                <p className="mt-2 break-words text-sm font-bold text-[#0a1535]">
                  {item.value}
                </p>

                <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FORMS AND OFFICE DETAILS */}
        <section className="px-4 py-10 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-2">
              {/* LEFT SIDE: CONTACT AND PARTNER FORMS */}
              <div className={`${cardClass} overflow-hidden`}>
                {/* TABS */}
                <div className="m-4 grid grid-cols-2 gap-1 rounded-xl bg-emerald-50/90 p-1.5">
                  <button
                    type="button"
                    onClick={() => setTab("contact")}
                    className={`rounded-lg px-2 py-3 text-xs font-bold transition-all sm:text-sm ${
                      tab === "contact"
                        ? "bg-gradient-to-r from-[#0a1535] to-[#142b50] text-white shadow-md"
                        : "text-slate-500 hover:bg-white hover:text-[#0a1535]"
                    }`}
                  >
                    ✉️ Contact Us
                  </button>

                  <button
                    type="button"
                    onClick={() => setTab("partner")}
                    className={`rounded-lg px-2 py-3 text-xs font-bold transition-all sm:text-sm ${
                      tab === "partner"
                        ? "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-md"
                        : "text-slate-500 hover:bg-white hover:text-emerald-700"
                    }`}
                  >
                    🤝 Become a Partner
                  </button>
                </div>

                <div className="px-5 pb-7 sm:px-8">
                  {/* CONTACT FORM */}
                  {tab === "contact" && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600">
                        Send Message
                      </span>

                      <h2 className="mt-2 text-2xl font-bold text-[#0a1535]">
                        Drop Us a Line
                      </h2>

                      <p className="mb-6 mt-2 text-xs leading-6 text-slate-500">
                        Fill out the form and we'll get back to you within 24
                        hours.
                      </p>

                      <form
                        onSubmit={handleContactSubmit}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>Full Name *</label>
                            <input
                              required
                              type="text"
                              autoComplete="name"
                              value={contactForm.name}
                              onChange={(e) =>
                                setContactForm({
                                  ...contactForm,
                                  name: e.target.value,
                                })
                              }
                              placeholder="John Doe"
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Email Address *
                            </label>
                            <input
                              required
                              type="email"
                              autoComplete="email"
                              value={contactForm.email}
                              onChange={(e) =>
                                setContactForm({
                                  ...contactForm,
                                  email: e.target.value,
                                })
                              }
                              placeholder="you@example.com"
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>Phone Number</label>
                            <input
                              type="tel"
                              autoComplete="tel"
                              value={contactForm.phone}
                              onChange={(e) =>
                                setContactForm({
                                  ...contactForm,
                                  phone: e.target.value,
                                })
                              }
                              placeholder="+91 98765 43210"
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>Subject *</label>
                            <select
                              required
                              value={contactForm.subject}
                              onChange={(e) =>
                                setContactForm({
                                  ...contactForm,
                                  subject: e.target.value,
                                })
                              }
                              className={inputClass}
                            >
                              <option value="">Select a subject</option>
                              <option value="loan">Loan Enquiry</option>
                              <option value="application">
                                Application Status
                              </option>
                              <option value="payment">Payment or EMI</option>
                              <option value="account">Account Support</option>
                              <option value="complaint">Complaint</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Your Message *</label>
                          <textarea
                            required
                            rows={5}
                            value={contactForm.message}
                            onChange={(e) =>
                              setContactForm({
                                ...contactForm,
                                message: e.target.value,
                              })
                            }
                            placeholder="Tell us how we can help you..."
                            className={`${inputClass} resize-none`}
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={contactSubmitted}
                          className={`w-full rounded-xl py-3.5 text-sm font-bold text-white shadow-md transition-all ${
                            contactSubmitted
                              ? "cursor-not-allowed bg-emerald-500"
                              : "bg-gradient-to-r from-[#0a1535] to-emerald-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/20 active:translate-y-0"
                          }`}
                        >
                          {contactSubmitted
                            ? "✓ Message Submitted!"
                            : "Send Message →"}
                        </button>

                        <p className="text-center text-[10px] text-slate-400">
                          Your information will be handled responsibly.
                        </p>
                      </form>
                    </>
                  )}

                  {/* PARTNER FORM */}
                  {tab === "partner" && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600">
                        Partnership Enquiry
                      </span>

                      <h2 className="mt-2 text-2xl font-bold text-[#0a1535]">
                        Become Our Partner
                      </h2>

                      <p className="mb-6 mt-2 text-xs leading-6 text-slate-500">
                        Let's grow together. Tell us about your business and our
                        team will contact you.
                      </p>

                      <form
                        onSubmit={handlePartnerSubmit}
                        className="space-y-4"
                      >
                        <div>
                          <label className={labelClass}>Company Name *</label>
                          <input
                            required
                            type="text"
                            value={partnerForm.companyName}
                            onChange={(e) =>
                              setPartnerForm({
                                ...partnerForm,
                                companyName: e.target.value,
                              })
                            }
                            placeholder="Your company name"
                            className={inputClass}
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>
                              Contact Person *
                            </label>
                            <input
                              required
                              type="text"
                              value={partnerForm.contactPerson}
                              onChange={(e) =>
                                setPartnerForm({
                                  ...partnerForm,
                                  contactPerson: e.target.value,
                                })
                              }
                              placeholder="Full name"
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Email Address *
                            </label>
                            <input
                              required
                              type="email"
                              value={partnerForm.email}
                              onChange={(e) =>
                                setPartnerForm({
                                  ...partnerForm,
                                  email: e.target.value,
                                })
                              }
                              placeholder="business@example.com"
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>Phone Number *</label>
                            <input
                              required
                              type="tel"
                              value={partnerForm.phone}
                              onChange={(e) =>
                                setPartnerForm({
                                  ...partnerForm,
                                  phone: e.target.value,
                                })
                              }
                              placeholder="+91 98765 43210"
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>Website</label>
                            <input
                              type="url"
                              value={partnerForm.website}
                              onChange={(e) =>
                                setPartnerForm({
                                  ...partnerForm,
                                  website: e.target.value,
                                })
                              }
                              placeholder="https://example.com"
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>Partner Type *</label>
                            <select
                              required
                              value={partnerForm.partnerType}
                              onChange={(e) =>
                                setPartnerForm({
                                  ...partnerForm,
                                  partnerType: e.target.value,
                                })
                              }
                              className={inputClass}
                            >
                              <option value="">Select partner type</option>
                              <option value="bank">Bank</option>
                              <option value="nbfc">NBFC</option>
                              <option value="dsa">DSA / Agent</option>
                              <option value="fintech">Fintech Platform</option>
                              <option value="broker">Broker</option>
                              <option value="other">Other</option>
                            </select>
                          </div>

                          <div>
                            <label className={labelClass}>City *</label>
                            <input
                              required
                              type="text"
                              value={partnerForm.city}
                              onChange={(e) =>
                                setPartnerForm({
                                  ...partnerForm,
                                  city: e.target.value,
                                })
                              }
                              placeholder="Your city"
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>
                            Tell Us About Your Business *
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={partnerForm.message}
                            onChange={(e) =>
                              setPartnerForm({
                                ...partnerForm,
                                message: e.target.value,
                              })
                            }
                            placeholder="Share your business model and the partnership you're looking for..."
                            className={`${inputClass} resize-none`}
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={partnerSubmitted}
                          className={`w-full rounded-xl py-3.5 text-sm font-bold text-white shadow-md transition-all ${
                            partnerSubmitted
                              ? "cursor-not-allowed bg-emerald-500"
                              : "bg-gradient-to-r from-emerald-600 to-[#0a1535] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/20 active:translate-y-0"
                          }`}
                        >
                          {partnerSubmitted
                            ? "✓ Application Submitted!"
                            : "Submit Partnership Request →"}
                        </button>

                        <p className="text-center text-[10px] text-slate-400">
                          Our partnership team reviews applications within 2–3
                          business days.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE: MAP AND OFFICE DETAILS */}
              <div className="space-y-6">
                {/* MAP */}
                <div className="h-[280px] overflow-hidden rounded-2xl border border-emerald-100 bg-white/80 shadow-sm backdrop-blur-md">
                  <iframe
                    title="BheemLoan Office Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8865158297165!2d77.6396!3d12.9121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzQzLjYiTiA3N8KwMzgnMjIuNiJF!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* OFFICE CARD */}
                <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-white/90 via-emerald-50/90 to-blue-50/90 p-6 shadow-sm backdrop-blur-md">
                  <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-200/40 blur-3xl" />

                  <div className="relative">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                      Head Office
                    </span>

                    <h3 className="mb-4 mt-2 text-lg font-bold text-[#0a1535]">
                      BheemLoan Services Pvt. Ltd.
                    </h3>

                    <div className="space-y-4 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                          📍
                        </span>
                        <p className="leading-6 text-slate-600">
                          No. 1187, Bhagwati, 5th Main, 21st Cross Rd,
                          <br />
                          7th Sector, HSR Layout, Bengaluru,
                          <br />
                          Karnataka 560102
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                          ✉️
                        </span>
                        <p className="break-all text-slate-600">
                          info@BheemLoan.com
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                          🕐
                        </span>
                        <p className="text-slate-600">
                          Mon-Sat · 9 AM - 9 PM IST
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-emerald-100 pt-5">
                      <p className="mb-3 text-xs font-semibold text-[#0a1535]">
                        Connect with us
                      </p>

                      <div className="flex gap-2">
                        {["X", "in", "f", "ig", "yt"].map((social) => (
                          <span
                            key={social}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 bg-white text-xs font-bold text-[#0a1535] transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700"
                          >
                            {social}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="border-t border-emerald-100 bg-white/70 px-4 py-14 backdrop-blur-sm sm:px-8 lg:px-16">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600">
                Need Help?
              </span>

              <h2 className="mt-2 text-2xl font-bold text-[#0a1535] sm:text-3xl">
                Frequently Asked Questions
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Find answers to common questions about BheemLoan.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border border-emerald-100 bg-white/80 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-sm font-semibold text-[#0a1535] sm:p-5 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="mr-3 text-xs font-bold text-emerald-600">
                        0{index + 1}
                      </span>
                      {faq.q}
                    </span>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg text-emerald-700 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="border-t border-emerald-100 px-5 pb-5 pt-4 text-sm leading-6 text-slate-600">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="relative overflow-hidden border-t border-emerald-100 bg-gradient-to-r from-emerald-50/90 via-white/80 to-blue-50/90 px-4 py-12 backdrop-blur-sm sm:px-8 lg:px-16">
          <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />

          <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-bold text-[#0a1535] sm:text-2xl">
                Still have questions?
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Talk to our loan experts — free consultation, no obligation.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="tel:+9118001234567"
                className="rounded-xl bg-gradient-to-r from-[#0a1535] to-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                📞 Call Now
              </a>

              <a
                href="mailto:support@BheemLoan.com"
                className="rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50"
              >
                ✉️ Email Us
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ANIMATION CSS */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(25px, -30px);
          }
        }

        @keyframes floatDelay {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-30px, 25px);
          }
        }

        .animate-float {
          animation: float 9s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: floatDelay 11s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-float,
          .animate-float-delay {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
