import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

const projects = [
  {
    src: "/photos/hero.jpg",
    tag: "Full renovation",
    title: "Contemporary master suite",
    text: "Walk-in shower, freestanding bath, warm wood vanity and soft stone tones.",
  },
  {
    src: "/photos/ensuite.jpg",
    tag: "En-suite",
    title: "Moody en-suite retreat",
    text: "Deep green tiles, dark fixtures and a frameless glass shower enclosure.",
  },
  {
    src: "/photos/family.jpg",
    tag: "Family bathroom",
    title: "Light and practical family bath",
    text: "Clean lines, durable finishes and clever storage for a busy household.",
  },
  {
    src: "/photos/cloakroom.jpg",
    tag: "Cloakroom",
    title: "Character cloakroom",
    text: "Small space, big personality — patterned floor, classic fittings, rich colour.",
  },
  {
    src: "/photos/wetroom.jpg",
    tag: "Wet room",
    title: "Accessible wet room",
    text: "Level-access design with non-slip surfaces and elegant, practical detailing.",
  },
  {
    src: "/photos/spa.jpg",
    tag: "Full renovation",
    title: "Minimalist spa bathroom",
    text: "Monochrome palette, large-format tiles and a calm, hotel-like atmosphere.",
  },
];

const steps = [
  ["Consultation", "We meet, discuss how you use the room, and explore ideas against your budget."],
  ["Survey & design", "Precise measurements, then detailed plans, materials and a clear proposal."],
  ["Refinement", "You review the design, adjust finishes, and we lock the timeline."],
  ["Installation", "Our team works carefully, keeps the site tidy, and stays in touch."],
  ["Handover", "A final walk-through, care guidance, and a bathroom you are happy to live with."],
];

function Home() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1c1c1c]">
      <header className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-[#e5e2dc] bg-[#faf9f7]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between px-6">
          <a href="#top" className="font-['Cormorant_Garamond'] text-[1.45rem] font-semibold tracking-tight">
            Haven<span className="font-normal text-black/60">Bathrooms</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-[#5c5c5c] md:flex">
            <a href="#services" className="hover:text-black">Services</a>
            <a href="#process" className="hover:text-black">Process</a>
            <a href="#portfolio" className="hover:text-black">Portfolio</a>
            <a href="#about" className="hover:text-black">About</a>
            <a href="#contact" className="rounded-md bg-[#2c3e50] px-4 py-2.5 text-white hover:bg-[#3d5266]">
              Book consultation
            </a>
          </nav>
          <button
            type="button"
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block h-0.5 w-5 bg-black" />
            <span className="block h-0.5 w-5 bg-black" />
            <span className="block h-0.5 w-5 bg-black" />
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-4 border-b border-[#e5e2dc] bg-[#faf9f7] px-6 py-5 text-sm md:hidden">
            {[
              ["#services", "Services"],
              ["#process", "Process"],
              ["#portfolio", "Portfolio"],
              ["#about", "About"],
              ["#contact", "Book consultation"],
            ].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative flex min-h-[92vh] items-center bg-[#1a2332] text-white">
          <img
            src="/photos/hero.jpg"
            alt="Freestanding bath in a contemporary bathroom"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2332]/90 via-[#1a2332]/55 to-transparent" />
          <div className="relative mx-auto w-full max-w-[1120px] px-6 pt-24 pb-16">
            <p className="text-xs font-medium tracking-[0.16em] text-white/70 uppercase">Design · Supply · Install</p>
            <h1 className="mt-3 max-w-3xl font-['Cormorant_Garamond'] text-5xl leading-[1.05] font-medium sm:text-7xl">
              Bathrooms designed<br />with intention
            </h1>
            <p className="mt-6 max-w-xl text-lg font-light text-white/85">
              Calm, beautifully crafted bathrooms tailored to your home. From the first conversation to the last tile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-md bg-white px-6 py-3.5 text-sm font-medium text-[#1a2332]">
                Start your project
              </a>
              <a href="#portfolio" className="rounded-md border border-white/50 px-6 py-3.5 text-sm font-medium text-white">
                View our work
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-6 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-['Cormorant_Garamond'] text-4xl font-medium">Where your bathroom journey begins</h2>
              <p className="mt-5 text-[#5c5c5c]">
                Every project starts with listening. We take time to understand how you use the space, what you love, and what needs to work harder. Then we design, supply and install with care.
              </p>
              <p className="mt-4 text-[#5c5c5c]">
                Whether you need a complete renovation, a layout rethink, or a refined upgrade, we guide every decision with clarity.
              </p>
            </div>
            <div className="grid gap-4">
              {[
                ["12+", "Years of experience"],
                ["480+", "Bathrooms completed"],
                ["5.0", "Average client rating"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-md border border-[#e5e2dc] bg-[#f3f1ed] px-6 py-5">
                  <div className="font-['Cormorant_Garamond'] text-4xl text-[#2c3e50]">{n}</div>
                  <div className="text-sm text-[#5c5c5c]">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="py-20">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="mx-auto mb-12 max-w-xl text-center">
              <p className="text-xs tracking-[0.16em] text-[#5c5c5c] uppercase">What we offer</p>
              <h2 className="mt-2 font-['Cormorant_Garamond'] text-4xl font-medium">Services tailored to your project</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Full bathroom renovation", "Complete strip-out and rebuild. New layout, plumbing, tiling, fixtures and finishes — managed from start to finish."],
                ["02", "Design & supply", "Bespoke design with detailed plans and product specification. We source materials and coordinate delivery."],
                ["03", "Walk-in showers & wet rooms", "Modern, accessible shower spaces with thoughtful drainage, screening and storage."],
                ["04", "En-suites & cloakrooms", "Smaller rooms that still feel considered — maximising storage, light and a sense of calm."],
              ].map(([n, t, d]) => (
                <article key={n} className="rounded-md border border-[#e5e2dc] bg-white p-7">
                  <div className="font-['Cormorant_Garamond'] text-2xl text-[#2c3e50]/50">{n}</div>
                  <h3 className="mt-3 font-['Cormorant_Garamond'] text-2xl font-medium">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c5c5c]">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-white py-20">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="mx-auto mb-12 max-w-xl text-center">
              <p className="text-xs tracking-[0.16em] text-[#5c5c5c] uppercase">How we work</p>
              <h2 className="mt-2 font-['Cormorant_Garamond'] text-4xl font-medium">A clear, calm process</h2>
              <p className="mt-3 text-[#5c5c5c]">You always know what happens next.</p>
            </div>
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map(([title, text], i) => (
                <li key={title} className="text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#2c3e50] text-sm text-white">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 font-['Cormorant_Garamond'] text-xl font-medium">{title}</h3>
                  <p className="mt-2 text-sm text-[#5c5c5c]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="portfolio" className="bg-[#f3f1ed] py-20">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="mx-auto mb-12 max-w-xl text-center">
              <p className="text-xs tracking-[0.16em] text-[#5c5c5c] uppercase">Selected work</p>
              <h2 className="mt-2 font-['Cormorant_Garamond'] text-4xl font-medium">Recent projects</h2>
              <p className="mt-3 text-[#5c5c5c]">Real rooms, finished properly — not stock filler.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <article key={p.title} className="overflow-hidden rounded-md border border-[#e5e2dc] bg-white">
                  <div className="relative h-56">
                    <img src={p.src} alt={p.title} className="h-full w-full object-cover" />
                    <span className="absolute bottom-3 left-3 bg-white/92 px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase">
                      {p.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-['Cormorant_Garamond'] text-2xl font-medium">{p.title}</h3>
                    <p className="mt-1 text-sm text-[#5c5c5c]">{p.text}</p>
                    <a href="#contact" className="mt-3 inline-block text-sm font-medium text-[#2c3e50] underline-offset-2 hover:underline">
                      Enquire about similar
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-white py-20">
          <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-6 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#5c5c5c] uppercase">About us</p>
              <h2 className="mt-2 font-['Cormorant_Garamond'] text-4xl font-medium">Craftsmanship and calm guidance</h2>
              <p className="mt-5 text-[#5c5c5c]">
                Haven Bathrooms grew from a simple belief: a renovation should feel considered, not chaotic. Design sensitivity and solid technical knowledge, so the finished space looks right and works for years.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-[#5c5c5c]">
                {[
                  "Fully insured, experienced installers",
                  "Premium brands and carefully chosen materials",
                  "Transparent pricing and realistic timelines",
                  "Aftercare guidance when the project is complete",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2c3e50]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <figure>
              <img src="/photos/detail.jpg" alt="Brass tap and marble vanity detail" className="h-80 w-full rounded-md object-cover" />
              <figcaption className="mt-3 text-sm text-[#5c5c5c]">
                One point of contact from first sketch to final silicone.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="mb-10 text-center font-['Cormorant_Garamond'] text-4xl font-medium">What people say</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                ["The process was calm and well organised from the first meeting. The finished bathroom is exactly what we hoped for — better, actually.", "Sarah & James, family bathroom"],
                ["They listened carefully, suggested improvements we had not thought of, and the installation team were respectful and tidy.", "Elena, master en-suite"],
                ["We had a tight space and a clear budget. Haven delivered a beautiful, practical result without any drama.", "Michael, cloakroom"],
              ].map(([quote, who]) => (
                <blockquote key={who} className="rounded-md border border-[#e5e2dc] bg-white p-7">
                  <p className="font-['Cormorant_Garamond'] text-xl leading-snug italic">“{quote}”</p>
                  <cite className="mt-5 block text-sm text-[#5c5c5c] not-italic">— {who}</cite>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-white py-20">
          <div className="mx-auto grid max-w-[1120px] gap-12 px-6 md:grid-cols-2">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#5c5c5c] uppercase">Get in touch</p>
              <h2 className="mt-2 font-['Cormorant_Garamond'] text-4xl font-medium">Ready to begin?</h2>
              <p className="mt-4 text-[#5c5c5c]">
                Tell us a little about your project. We will arrange a no-obligation consultation.
              </p>
              <div className="mt-8 space-y-4 text-sm">
                <p><strong>Phone</strong><br />+44 (0) 20 7946 0000</p>
                <p><strong>Email</strong><br />hello@havenbathrooms.example</p>
                <p><strong>Studio</strong><br />By appointment</p>
              </div>
            </div>
            {sent ? (
              <div className="flex items-center rounded-md border border-[#e5e2dc] bg-[#f3f1ed] p-8">
                <p className="font-['Cormorant_Garamond'] text-3xl">Thank you. We will reply within one working day.</p>
              </div>
            ) : (
              <form
                className="rounded-md border border-[#e5e2dc] bg-[#f3f1ed] p-7"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label className="mb-4 block text-sm font-medium">
                  Name
                  <input required name="name" className="mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5" />
                </label>
                <label className="mb-4 block text-sm font-medium">
                  Email
                  <input required type="email" name="email" className="mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5" />
                </label>
                <label className="mb-4 block text-sm font-medium">
                  Project type
                  <select name="project" className="mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5">
                    <option>Full bathroom renovation</option>
                    <option>En-suite</option>
                    <option>Walk-in shower / wet room</option>
                    <option>Cloakroom</option>
                    <option>Design & supply only</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label className="mb-5 block text-sm font-medium">
                  Message
                  <textarea name="message" rows={4} className="mt-1 w-full rounded-md border border-[#e5e2dc] bg-white px-3 py-2.5" />
                </label>
                <button type="submit" className="w-full rounded-md bg-[#2c3e50] py-3 text-sm font-medium text-white">
                  Send enquiry
                </button>
                <p className="mt-3 text-center text-xs text-[#5c5c5c]">Demo form — nothing is stored or emailed.</p>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-[#1a1a1a] px-6 py-12 text-sm text-white/70">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6 sm:flex-row sm:justify-between">
          <div>
            <div className="font-['Cormorant_Garamond'] text-2xl text-white">Haven Bathrooms</div>
            <p className="mt-2">Thoughtful bathroom design and installation.</p>
          </div>
          <div className="flex flex-col gap-2">
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
          </div>
          <p className="max-w-xs">© 2026 Haven Bathrooms. A design sample inspired by clear, portfolio-led bathroom studios.</p>
        </div>
      </footer>
    </div>
  );
}
