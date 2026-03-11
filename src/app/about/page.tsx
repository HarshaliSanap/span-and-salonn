import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-zinc-50">
      <section className="border-b border-zinc-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            About Jawed Habib Hair &amp; Beauty Salon
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600">
            A contemporary sanctuary where beauty rituals meet mindful
            relaxation. Designed to help you pause, breathe, and feel your best.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:grid sm:grid-cols-2 sm:gap-12 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Our Story
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            Jawed Habib Hair &amp; Beauty Salon was born from a simple idea — to create a space where
            every visit feels like a mini vacation. Our founders combined years
            of experience in luxury hospitality and professional beauty to
            design a salon that balances aesthetics with comfort.
          </p>
          <p className="text-sm leading-relaxed text-zinc-600">
            From carefully chosen products to thoughtfully designed interiors,
            every detail is crafted to help you unwind. Whether it&apos;s a
            quick grooming session or a full spa day, we aim to make each
            appointment feel personalised and memorable.
          </p>
        </div>

        <div className="mt-8 space-y-4 sm:mt-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-zinc-200 shadow-lg shadow-rose-100">
            <Image
              src="https://images.pexels.com/photos/3738338/pexels-photo-3738338.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Salon interior ambience"
              fill
              className="object-cover"
            />
          </div>
          <div className="grid gap-3 text-xs text-zinc-700 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-3 shadow-sm">
              <p className="text-lg font-semibold text-rose-600">10+</p>
              <p>Years of combined expertise</p>
            </div>
            <div className="rounded-2xl bg-white p-3 shadow-sm">
              <p className="text-lg font-semibold text-rose-600">2K+</p>
              <p>Happy guests and counting</p>
            </div>
            <div className="rounded-2xl bg-white p-3 shadow-sm">
              <p className="text-lg font-semibold text-rose-600">5-Star</p>
              <p>Rated experience by clients</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-100 bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
                Our Mission
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600">
                To redefine everyday beauty and self-care by offering
                personalised, high-quality salon and spa services in a space
                that feels warm, welcoming, and inclusive.
              </p>
            </div>
            <div className="space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
                Our Vision
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600">
                To become the city&apos;s most trusted beauty and wellness
                destination, known for our artistry, ethics, and exceptional
                guest experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="mb-5 text-xl font-semibold tracking-tight text-zinc-900">
          Meet the team
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Neha Kapoor",
              role: "Creative Director & Stylist",
              image:
                "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              name: "Rohan Verma",
              role: "Senior Barber & Grooming Expert",
              image:
                "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              name: "Ananya Singh",
              role: "Skin & Spa Specialist",
              image:
                "https://images.pexels.com/photos/3760852/pexels-photo-3760852.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
          ].map((member) => (
            <article
              key={member.name}
              className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm"
            >
              <div className="relative h-52">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-zinc-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs text-rose-600">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

