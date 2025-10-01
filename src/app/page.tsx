export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-yellow-50 text-gray-900 dark:from-pink-950 dark:to-yellow-950 dark:text-gray-100">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-black/20 bg-white/90 dark:bg-black/40 border-b border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#" className="font-bold text-lg sm:text-xl tracking-tight">
            Your Ice Cream Shop
          </a>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#menu" className="hover:opacity-80">Menu</a>
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#visit" className="hover:opacity-80">Visit</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <a
            href="tel:+15551234567"
            className="ml-4 inline-flex items-center gap-2 rounded-full bg-pink-600 text-white px-4 py-2 text-sm font-semibold shadow-sm hover:bg-pink-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60"
          >
            Order now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Handcrafted ice cream, churned fresh daily
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-700 dark:text-gray-300">
              Classic favorites and seasonal specials made with simple ingredients and lots of love.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="inline-flex items-center justify-center rounded-full bg-yellow-400 text-gray-900 px-5 py-2.5 text-sm font-semibold shadow hover:bg-yellow-300"
              >
                View menu
              </a>
              <a
                href="#visit"
                className="inline-flex items-center justify-center rounded-full border border-gray-300/70 dark:border-white/20 px-5 py-2.5 text-sm font-semibold hover:bg-white/60 dark:hover:bg-white/10"
              >
                Visit us
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-pink-200 via-rose-200 to-amber-200 dark:from-pink-800 dark:via-rose-800 dark:to-amber-800 shadow-inner grid place-items-center">
              <div className="text-7xl" aria-hidden>
                🍦
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu / Featured Flavors */}
      <section id="menu" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold">Featured flavors</h2>
          <span className="text-sm text-gray-600 dark:text-gray-300">Single $4.50 • Double $7.50</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { emoji: "🍯", name: "Vanilla Bean", desc: "Madagascar vanilla with a touch of honey" },
            { emoji: "🍫", name: "Chocolate Fudge", desc: "Rich cocoa with fudge ripple" },
            { emoji: "🍓", name: "Strawberry Swirl", desc: "Local strawberries, bright and sweet" },
            { emoji: "🌿", name: "Mint Chip", desc: "Fresh mint and dark chocolate" },
            { emoji: "🍪", name: "Cookies & Cream", desc: "Crunchy cookie pieces in sweet cream" },
            { emoji: "🥭", name: "Mango Sorbet", desc: "Dairy-free, intensely fruity" },
          ].map((f) => (
            <div
              key={f.name}
              className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5 shadow-sm hover:shadow transition-shadow"
            >
              <div className="text-3xl" aria-hidden>{f.emoji}</div>
              <h3 className="mt-3 font-semibold text-lg">{f.name}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="rounded-2xl bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/10 p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold">Made the slow way</h2>
          <p className="mt-4 text-gray-700 dark:text-gray-300">
            We churn in small batches using simple, high-quality ingredients. No artificial flavors, ever. Our
            menu changes with the seasons, so there’s always something new to try.
          </p>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/10 p-6">
            <h2 className="text-2xl font-bold">Visit us</h2>
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
              123 Sweet Street, Scoopville, ST 00000
            </p>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">Free street parking available.</p>
            <div className="mt-4 text-sm">
              <p className="font-semibold">Hours</p>
              <ul className="mt-1 space-y-1 text-gray-700 dark:text-gray-300">
                <li>Mon–Thu: 12:00–9:00 pm</li>
                <li>Fri–Sat: 12:00–10:00 pm</li>
                <li>Sun: 12:00–8:00 pm</li>
              </ul>
            </div>
          </div>
          <div className="rounded-2xl bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/10 p-6">
            <h2 className="text-2xl font-bold">Catering & events</h2>
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
              Bring the scoop shop to your party! We offer pop-up carts and custom flavor menus for weddings,
              birthdays, and corporate events.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-block rounded-full bg-pink-600 text-white px-4 py-2 text-sm font-semibold hover:bg-pink-700"
            >
              Get a quote
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="rounded-2xl bg-white/80 dark:bg-white/10 border border-black/10 dark:border-white/10 p-6 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">Say hello</h2>
          <p className="mt-2 text-gray-700 dark:text-gray-300">We’d love to hear from you.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center rounded-full bg-yellow-400 text-gray-900 px-5 py-2.5 text-sm font-semibold shadow hover:bg-yellow-300"
            >
              Call (555) 123-4567
            </a>
            <a
              href="mailto:hello@your-icecream-shop.com"
              className="inline-flex items-center justify-center rounded-full border border-gray-300/70 dark:border-white/20 px-5 py-2.5 text-sm font-semibold hover:bg-white/60 dark:hover:bg-white/10"
            >
              Email us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-600 dark:text-gray-300">
          <p>
            © {new Date().getFullYear()} Your Ice Cream Shop. All rights reserved.
          </p>
          <nav className="flex items-center gap-4">
            <a href="#menu" className="hover:opacity-80">Menu</a>
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#visit" className="hover:opacity-80">Visit</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
