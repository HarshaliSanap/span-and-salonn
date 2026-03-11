"use client";

import { FaLocationDot } from "react-icons/fa6";
import { FiMail, FiPhone } from "react-icons/fi";

export default function ContactPage() {
  return (
    <div className="bg-zinc-50">
      <section className="border-b border-zinc-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600">
            Have a question, need help with bookings, or want to plan a bridal
            package? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] sm:gap-10 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
              Get in touch
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Fill in the form and our team will call you back to confirm your
              appointment details.
            </p>
          </div>

          <form
            className="space-y-4 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none ring-rose-100 focus:bg-white focus:ring-2"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none ring-rose-100 focus:bg-white focus:ring-2"
                  required
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-700">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="+91-"
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none ring-rose-100 focus:bg-white focus:ring-2"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-700">
                  Preferred Date & Time
                </label>
                <input
                  type="text"
                  placeholder="e.g. Saturday, 4–6 PM"
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none ring-rose-100 focus:bg-white focus:ring-2"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us the services you’re interested in..."
                className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none ring-rose-100 focus:bg-white focus:ring-2"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-rose-200 transition hover:bg-rose-600 sm:w-auto"
            >
              Submit Enquiry
            </button>
            <p className="text-xs text-zinc-500">
              This is a demo form. Submissions are not stored.
            </p>
          </form>
        </div>

        <div className="mt-10 space-y-5 sm:mt-0">
          <div className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold tracking-tight text-zinc-900">
              Salon Details
            </h2>
            <div className="space-y-3 text-sm text-zinc-600">
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                  <FaLocationDot className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-zinc-800">Address</p>
                  <p>
                    1st floor, Old Mumbai-Pune Hwy, above Reliance SmartBazar,
                    <br />
                    Anand Nagar Chinchwad, Pune
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                  <FiPhone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-zinc-800">Phone</p>
                  <p>+91 7507460003</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                  <FiMail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-zinc-800">Email</p>
                  <p><a href="mailto:customercare@jawedhabib.com">customercare@jawedhabib.com</a></p>
                </div>
              </div>
              <p className="text-xs text-zinc-500">
                Open: Tue–Sun, 10:00 AM – 8:00 PM · Closed on Mondays
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm">
            <div className="aspect-[4/3]">
              <iframe
                title="NexSalon & Spa Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.454215876855!2d72.87765541536752!3d19.17232825366126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63bbf5e9d17%3A0x6db7a1d215c6f0ca!2sSalon!5e0!3m2!1sen!2sin!4v1704880000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

