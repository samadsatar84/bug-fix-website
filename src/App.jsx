import React from "react";

const services = [
  {
    title: "React Bug Fixing",
    desc: "Fix broken components, hooks issues, rendering bugs, state problems, and UI behavior errors in React applications.",
    image: "/fix-service-1.jpg",
  },
  {
    title: "Frontend UI & Responsive Fixes",
    desc: "Repair mobile layout issues, broken sections, CSS bugs, spacing mistakes, and inconsistent responsive behavior.",
    image: "/fix-service-2.jpg",
  },
  {
    title: "API, Backend & Deployment Errors",
    desc: "Solve API integration bugs, Node.js and Express issues, auth problems, and deployment failures on Vercel or Netlify.",
    image: "/fix-service-3.jpg",
  },
];

const process = [
  {
    number: "01",
    title: "Issue Review",
    desc: "You send the error details, screenshots, bug behavior, or repository access.",
  },
  {
    number: "02",
    title: "Root Cause Analysis",
    desc: "I inspect the code properly and identify the actual source of the issue.",
  },
  {
    number: "03",
    title: "Fix & Testing",
    desc: "I resolve the problem and test carefully to make sure the solution works.",
  },
  {
    number: "04",
    title: "Final Delivery",
    desc: "You receive the corrected result with a clean explanation of what was fixed.",
  },
];

const packages = [
  {
    name: "Basic",
    price: "$20",
    description: "Best for small bugs and quick corrections.",
    features: [
      "1 small bug fix",
      "CSS / UI issue",
      "Simple JavaScript error",
      "Fast delivery",
    ],
  },
  {
    name: "Standard",
    price: "$50",
    description: "Best for medium frontend debugging tasks.",
    features: [
      "React bug fixing",
      "Responsive layout issue",
      "API integration fix",
      "Testing included",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "$100",
    description: "Best for complex or multiple issue fixing.",
    features: [
      "Multiple bug fixes",
      "Frontend + backend issues",
      "Deployment error fixing",
      "Detailed debugging",
    ],
  },
];

const faqs = [
  {
    q: "What kind of bugs do you fix?",
    a: "I fix React bugs, JavaScript errors, UI issues, responsive layout problems, API integration bugs, backend issues, and deployment failures.",
  },
  {
    q: "Can you fix urgent issues?",
    a: "Yes, if the issue scope is clear and access is available, urgent fixes are possible.",
  },
  {
    q: "Do you work with frontend and backend both?",
    a: "Yes. I can handle frontend bug fixing as well as Node.js, Express, and integration-related backend issues.",
  },
  {
    q: "Can you fix Vercel or Netlify deployment problems?",
    a: "Yes. I can troubleshoot build failures, config issues, and deployment errors.",
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST API",
  "Git",
  "GitHub",
  "Vercel",
  "Netlify",
];

function SectionHeader({ label, title, text, center = false }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
        {label}
      </span>
      <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
        {text}
      </p>
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <div className="fixed inset-0 -z-20 bg-[#050816]" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_28%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_25%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.12),transparent_30%)]" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(circle_at_center,black,transparent_85%)]" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="text-xl font-black tracking-wide text-white">
            AbdulSamad<span className="text-emerald-400">Fix</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-300 md:flex">
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#process" className="transition hover:text-white">Process</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <a
            href="https://www.fiverr.com/users/samadsattar30/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-black shadow-[0_12px_35px_rgba(16,185,129,0.35)] transition hover:scale-[1.03] hover:bg-emerald-400"
          >
            Hire Me on Fiverr
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-200">
              Premium Website Bug Fixing Service
            </div>

            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Fix Your Website Bugs{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Fast, Clean, Professionally
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
              I help businesses and website owners solve React bugs, JavaScript
              errors, broken UI sections, API issues, backend problems, and
              deployment failures with practical and reliable debugging.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="https://www.fiverr.com/users/samadsattar30/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-black shadow-[0_12px_35px_rgba(16,185,129,0.35)] transition hover:scale-[1.03] hover:bg-emerald-400"
              >
                Fix My Website
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-black text-white">Fast</p>
                <p className="mt-1 text-sm text-zinc-400">Response and issue handling</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-black text-white">Clean</p>
                <p className="mt-1 text-sm text-zinc-400">Maintainable code fixes</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-black text-white">Reliable</p>
                <p className="mt-1 text-sm text-zinc-400">Tested working solutions</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute -left-10 top-12 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="absolute -right-10 bottom-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative w-full max-w-xl overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-3 shadow-[0_25px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <img
                src="/hero-bug-fix.jpg"
                alt="Bug fixing service"
                className="h-[520px] w-full rounded-[24px] object-cover"
              />

              <div className="absolute left-7 right-7 top-7 rounded-2xl border border-white/10 bg-[#08101e]/80 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="mt-4 space-y-2 font-mono text-xs text-zinc-300 sm:text-sm">
                  <p className="text-emerald-300">✓ React rendering bug fixed</p>
                  <p className="text-cyan-300">✓ API integration issue solved</p>
                  <p className="text-blue-300">✓ Deployment build error resolved</p>
                </div>
              </div>

              <div className="absolute bottom-7 left-7 rounded-2xl border border-white/10 bg-[#08101e]/85 px-5 py-4 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Service Focus
                </p>
                <p className="mt-2 text-lg font-bold text-white">
                  Debugging for modern web apps
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="mx-auto max-w-7xl px-6 pb-6 lg:px-8">
        <div className="grid gap-4 rounded-[28px] border border-white/10 bg-white/5 p-6 md:grid-cols-4">
          {[
            "React & JavaScript Errors",
            "Responsive UI Fixing",
            "API & Backend Debugging",
            "Vercel / Netlify Issues",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-4 text-sm font-medium text-zinc-200"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeader
          label="Services"
          title="Professional Bug Fixing Services Buyers Actually Need"
          text="This should not look like a generic portfolio. The website must clearly show what problems you solve and why a buyer should trust you."
          center
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30"
            >
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {service.desc}
                </p>

                <a
                  href="https://www.fiverr.com/users/samadsattar30/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
                >
                  Order this service →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About / proof section */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5">
            <img
              src="/about-debug.jpg"
              alt="Developer debugging website"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>

          <div>
            <SectionHeader
              label="Why Me"
              title="A Buyer Does Not Want Excuses. A Buyer Wants The Bug Fixed."
              text="That is the brutal truth. Most freelancers talk too much and solve too little. Your website should communicate speed, clarity, and technical confidence."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Root-cause focused debugging",
                "Clean, readable code fixes",
                "Frontend and backend issue support",
                "Clear communication with buyers",
                "Reliable testing before delivery",
                "Better trust than generic portfolios",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-zinc-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeader
          label="Process"
          title="How The Bug Fixing Process Works"
          text="This part builds trust because it makes you look structured instead of random."
          center
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {process.map((item) => (
            <div
              key={item.number}
              className="rounded-[26px] border border-white/10 bg-white/5 p-6"
            >
              <span className="text-sm font-black tracking-[0.2em] text-emerald-400">
                {item.number}
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="rounded-[30px] border border-white/10 bg-white/5 p-8">
          <SectionHeader
            label="Tech Stack"
            title="Technologies I Work With"
            text="Keep this relevant. Showing random tech makes you look unfocused."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-[#0a1020] px-5 py-3 text-sm font-medium text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeader
          label="Pricing"
          title="Flexible Packages for Different Bug Fixing Needs"
          text="You can adjust Fiverr pricing later, but the presentation should already feel premium."
          center
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-[30px] border p-8 ${
                pkg.featured
                  ? "border-emerald-400/40 bg-gradient-to-b from-emerald-400/12 to-cyan-400/8 shadow-[0_20px_60px_rgba(16,185,129,0.15)]"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {pkg.featured && (
                <div className="mb-5 inline-flex rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-black">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-black text-white">{pkg.name}</h3>
              <p className="mt-3 text-4xl font-black text-emerald-300">{pkg.price}</p>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{pkg.description}</p>

              <ul className="mt-8 space-y-4">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-zinc-200">
                    <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://www.fiverr.com/users/samadsattar30/"
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold transition ${
                  pkg.featured
                    ? "bg-emerald-500 text-black hover:bg-emerald-400"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                Choose Package
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <SectionHeader
          label="FAQ"
          title="Frequently Asked Questions"
          text="This removes buyer hesitation. Keep answers direct."
          center
        />

        <div className="mt-12 space-y-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-[24px] border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-lg font-bold text-white">{item.q}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 rounded-[34px] border border-white/10 bg-white/5 p-8 lg:grid-cols-[0.92fr_1.08fr] lg:p-10">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
              Contact
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Need a Website Bug Fixed?
            </h2>

            <p className="mt-5 text-base leading-8 text-zinc-400">
              Send the issue details clearly. The more exact the bug description,
              the faster the solution. This website is not just for looks — it
              should push buyers toward your Fiverr gig.
            </p>

            <div className="mt-8 space-y-3 text-sm text-zinc-300">
              <p>• React errors</p>
              <p>• CSS and responsive problems</p>
              <p>• API and backend bugs</p>
              <p>• Deployment failures</p>
            </div>

            <a
              href="https://www.fiverr.com/users/samadsattar30/"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-black shadow-[0_12px_35px_rgba(16,185,129,0.35)] transition hover:bg-emerald-400"
            >
              Contact Me on Fiverr
            </a>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[#0a1020] p-6">
            <form className="grid gap-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-white">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-2xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-white">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-white">
                  Website URL
                </label>
                <input
                  type="text"
                  placeholder="https://yourwebsite.com"
                  className="w-full rounded-2xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-white">
                  Describe Your Issue
                </label>
                <textarea
                  rows="5"
                  placeholder="Explain the bug, error, or broken feature..."
                  className="w-full rounded-2xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400/50"
                />
              </div>

              <button
                type="button"
                className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:bg-zinc-200"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            AbdulSamadFix — Professional debugging solutions for websites and web apps.
          </p>

          <div className="flex flex-wrap gap-5">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}