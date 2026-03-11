import { FaFacebookF, FaInstagram, FaTwitter,FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:flex-row lg:justify-between">
        <div className="max-w-sm space-y-3">
          <h3 className="text-lg font-semibold text-zinc-900">
            Jawed Habib Hair &amp; Beauty Salon
          </h3>
          <p className="text-sm leading-relaxed text-zinc-600">
            Experience luxury hair, beauty, and spa treatments in a calming,
            contemporary space designed for total relaxation.
          </p>
        </div>

        <div className="grid flex-1 gap-8 text-sm sm:grid-cols-3">
          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-900">
              Quick Links
            </h4>
            <ul className="space-y-2 text-zinc-600">
              <li>
                <Link href="/" className="transition hover:text-rose-500">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-rose-500"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-rose-500">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-rose-500"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-900">
              Contact
            </h4>
            <ul className="space-y-2 text-zinc-600">
              <li>1st floor, Old Mumbai-Pune Hwy, above Reliance SmartBazar</li>
              <li>Anand Nagar Chinchwad, Pune</li>
              <li>+91 7507460003</li>
              <li><a href="mailto:customercare@jawedhabib.com">customercare@jawedhabib.com</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-900">
              Follow Us
            </h4>
            <p className="mb-3 text-sm text-zinc-600">
              Stay connected for offers, trends & updates.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/jh_hairexpert/?hl=en"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-rose-500 shadow-sm shadow-rose-100 transition hover:bg-rose-500 hover:text-white"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/JawedHabibHairExpert/"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-rose-500 shadow-sm shadow-rose-100 transition hover:bg-rose-500 hover:text-white"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/JH_JawedHabib"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-rose-500 shadow-sm shadow-rose-100 transition hover:bg-rose-500 hover:text-white"
              >
                <FaTwitter className="h-4 w-4" />
              </a>
              
              <a href="https://wa.me/9811027096"
             aria-label="WhatsApp"
           className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-green-500 shadow-sm shadow-green-100 transition hover:bg-green-500 hover:text-white"
               >
          <FaWhatsapp className="h-4 w-4" />
           </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-100 bg-white py-4">
        <p className="mx-auto max-w-6xl px-4 text-xs text-zinc-500 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Jawed Habib Hair &amp; Beauty Salon. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

