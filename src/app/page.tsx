import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Signature Hair Styling",
    description: "Precision cuts, color, and styling tailored to your features.",
    image:
      "https://images.pexels.com/photos/3993444/pexels-photo-3993444.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Rejuvenating Spa Rituals",
    description: "Full-body massages and spa therapies for deep relaxation.",
    image:
      "https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Luxury Facials",
    description: "Glow-boosting treatments for hydrated, radiant skin.",
    image:
      "https://images.pexels.com/photos/3738345/pexels-photo-3738345.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Bridal & Occasion Makeup",
    description: "Camera-ready looks that last from vows to after-party.",
    image:
      "https://images.pexels.com/photos/3764012/pexels-photo-3764012.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const testimonials = [
  {
    name: "Aarohi Shah",
    role: "Regular Client",
    quote:
      "The ambience is so calming and the staff are incredibly professional. I always walk out feeling refreshed and beautiful.",
  },
  {
    name: "Karan Mehta",
    role: "Grooming Client",
    quote:
      "Best grooming experience I’ve had in the city. Clean, classy, and they really listen to what you want.",
  },
  {
    name: "Simran Kaur",
    role: "Bridal Package",
    quote:
      "NexSalon took care of my complete bridal look. Every detail was perfect and I felt absolutely confident on my big day.",
  },
];

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-rose-50/60 via-white to-zinc-50">
      {/* Hero */}
      <section className="border-b border-rose-100/60 bg-[radial-gradient(circle_at_top,_#ffe4ee,_transparent_55%),linear-gradient(to_bottom,_#fff,_#fff)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:gap-16 lg:px-8">
          <div className="max-w-xl space-y-6 text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-600 ring-1 ring-rose-100">
              Luxury Salon & Spa Experience
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              Indulge in timeless beauty
              <span className="block text-rose-500">and complete relaxation.</span>
            </h1>
            <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
              Discover a curated menu of premium hair, skin, and spa rituals
              designed to restore balance, elevate your look, and leave you
              feeling truly pampered.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-start">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-rose-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-600"
              >
                Book Appointment
              </Link>
              <Link
                href="/services"
                className="text-sm font-medium text-rose-600 underline-offset-4 hover:underline"
              >
                Explore services
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-500 sm:justify-start">
              <span>Expert stylists & therapists</span>
              <span className="h-1 w-1 rounded-full bg-zinc-300" />
              <span>Premium global products</span>
              <span className="h-1 w-1 rounded-full bg-zinc-300" />
              <span>Curated spa ambience</span>
            </div>
          </div>

          <div className="relative w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-200 shadow-xl shadow-rose-100">
              <Image
                src="https://images.pexels.com/photos/3738340/pexels-photo-3738340.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Luxury salon and spa experience"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 rounded-2xl bg-white p-4 shadow-lg shadow-rose-100">
              <p className="text-xs font-semibold text-rose-600">
                4.9/5 Rated Experience
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                Trusted by over 2,000+ happy clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Signature Salon & Spa Services
            </h2>
            <p className="mt-2 text-sm text-zinc-600 sm:max-w-xl">
              From precision haircuts to soothing spa therapies, each service is
              thoughtfully designed to create a luxurious, rejuvenating
              experience.
            </p>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-rose-600 underline-offset-4 hover:underline"
          >
            View all services
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="text-sm font-semibold text-zinc-900">
                  {service.title}
                </h3>
                <p className="flex-1 text-xs leading-relaxed text-zinc-600">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="mt-2 text-xs font-semibold text-rose-600 underline-offset-4 hover:underline"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-rose-100/70 bg-rose-50/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl text-center sm:text-left">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Why choose Jawed Habib Hair &amp; Beauty Salon
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              We blend artistry, technology, and a soothing ambience to craft an
              indulgent experience from the moment you step in.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-white/70 p-5 shadow-sm shadow-rose-100">
              <h3 className="text-sm font-semibold text-zinc-900">
                Professional Stylists
              </h3>
              <p className="mt-2 text-xs text-zinc-600">
                Certified hair and beauty experts trained in the latest global
                trends and techniques.
              </p>
            </div>
            <div className="rounded-2xl bg-white/70 p-5 shadow-sm shadow-rose-100">
              <h3 className="text-sm font-semibold text-zinc-900">
                Premium Products
              </h3>
              <p className="mt-2 text-xs text-zinc-600">
                We carefully select high-performance, skin-safe products from
                leading international brands.
              </p>
            </div>
            <div className="rounded-2xl bg-white/70 p-5 shadow-sm shadow-rose-100">
              <h3 className="text-sm font-semibold text-zinc-900">
                Relaxing Atmosphere
              </h3>
              <p className="mt-2 text-xs text-zinc-600">
                Soft lighting, calming fragrances, and curated music for an
                immersive spa environment.
              </p>
            </div>
            <div className="rounded-2xl bg-white/70 p-5 shadow-sm shadow-rose-100">
              <h3 className="text-sm font-semibold text-zinc-900">
                Transparent Pricing
              </h3>
              <p className="mt-2 text-xs text-zinc-600">
                Clearly defined packages with no hidden charges, tailored for
                every budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            Loved by our clients
          </h2>
          <p className="mt-2 text-sm text-zinc-600 sm:max-w-xl sm:mx-auto">
            Hear what our guests say about their Jawed Habib Hair &amp; Beauty Salon experience.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-zinc-100 bg-white p-5 text-sm shadow-sm"
            >
              <blockquote className="text-xs leading-relaxed text-zinc-600">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4">
                <p className="text-sm font-semibold text-zinc-900">{t.name}</p>
                <p className="text-xs text-zinc-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
              Ready for your next self-care ritual?
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Reserve your slot today and let us craft a bespoke beauty
              experience for you.
            </p>
          </div>
          <div className="mt-4 flex gap-3 sm:mt-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-rose-200 transition hover:bg-rose-600"
            >
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
