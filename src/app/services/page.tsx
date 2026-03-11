import Image from "next/image";

type ServiceCategory = {
  name: string;
  services: {
    name: string;
    description: string;
    price?: string;
    image: string;
  }[];
};

const serviceCategories: ServiceCategory[] = [
  {
    name: "Hair Services",
    services: [
      {
        name: "Ladies Haircut & Styling",
        description:
          "Personalized haircut with professional blow-dry and finish.",
        price: "₹1,200 onwards",
        image:
          "https://images.pexels.com/photos/3993443/pexels-photo-3993443.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      {
        name: "Global Hair Color",
        description:
          "Ammonia-free global color for rich, multidimensional shine.",
        price: "₹3,500 onwards",
        image:
          "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      {
        name: "Hair Spa Ritual",
        description:
          "Deep conditioning treatment to repair, nourish, and add luster.",
        price: "₹1,800 onwards",
        image:
          "https://images.pexels.com/photos/3738344/pexels-photo-3738344.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
    ],
  },
  {
    name: "Spa Treatments",
    services: [
      {
        name: "Aromatherapy Massage",
        description:
          "A soothing full-body massage using essential oils to relax the mind and body.",
        price: "₹2,500 / 60 mins",
        image:
          "https://images.pexels.com/photos/3738331/pexels-photo-3738331.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      {
        name: "Deep Tissue Massage",
        description:
          "Therapeutic massage targeting deeper muscle layers to relieve tension.",
        price: "₹3,000 / 75 mins",
        image:
          "https://images.pexels.com/photos/3738342/pexels-photo-3738342.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
    ],
  },
  {
    name: "Facial & Skincare",
    services: [
      {
        name: "Hydra Glow Facial",
        description:
          "Advanced hydration therapy for instantly plump, radiant skin.",
        price: "₹3,200",
        image:
          "https://images.pexels.com/photos/3738347/pexels-photo-3738347.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      {
        name: "Detan & Brightening",
        description:
          "Targets uneven skin tone and sun damage for a brighter complexion.",
        price: "₹1,500",
        image:
          "https://images.pexels.com/photos/3738355/pexels-photo-3738355.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
    ],
  },
  {
    name: "Makeup Services",
    services: [
      {
        name: "Bridal Makeup",
        description:
          "HD/airbrush bridal makeup that lasts through every ceremony.",
        price: "On consultation",
        image:
          "https://images.pexels.com/photos/3764011/pexels-photo-3764011.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      {
        name: "Occasion Makeup",
        description:
          "Flawless looks for parties, sangeet, receptions, and more.",
        price: "₹2,500 onwards",
        image:
          "https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
    ],
  },
  {
    name: "Grooming",
    services: [
      {
        name: "Manicure & Pedicure",
        description:
          "Relaxing hand and foot rituals with exfoliation and polish.",
        price: "₹1,800 (Combo)",
        image:
          "https://images.pexels.com/photos/3738345/pexels-photo-3738345.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      {
        name: "Waxing (Full)",
        description:
          "Hygienic, gentle waxing with premium wax formulations for smooth skin.",
        price: "₹1,600 onwards",
        image:
          "https://images.pexels.com/photos/3738348/pexels-photo-3738348.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-zinc-50">
      <section className="border-b border-zinc-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Our Services
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600">
            Explore a thoughtfully curated menu of salon and spa services.
            Prices may vary based on hair length, skin type, or customization.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {serviceCategories.map((category) => (
            <div key={category.name} className="space-y-5">
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
                {category.name}
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {category.services.map((service) => (
                  <article
                    key={service.name}
                    className="flex flex-col overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative h-40">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <h3 className="text-sm font-semibold text-zinc-900">
                        {service.name}
                      </h3>
                      <p className="flex-1 text-xs leading-relaxed text-zinc-600">
                        {service.description}
                      </p>
                      {service.price && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">
                          {service.price}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

