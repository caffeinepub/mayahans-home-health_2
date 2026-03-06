import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Phone } from "lucide-react";

const cities = [
  { name: "Delhi", phones: ["8171516377", "9289480236"] },
  { name: "Noida / NCR", phones: ["8171516377", "7017086313"] },
  { name: "Chandigarh", phones: ["9915522626"] },
  { name: "Gurgaon", phones: ["7017086313"] },
  { name: "Patna", phones: ["8171516377"] },
  { name: "All India", phones: ["8171516377"] },
];

const addresses = [
  "Near Sona Palace Banquet, Khemni Chak, Patna",
  "Dr. Ravi Arora, Near Chaddha Palace, Prince Road, Moradabad",
  "Sec 43, Gurgaon",
];

const quickLinks = [
  { label: "Home", href: "/" as const },
  { label: "Our Services", href: "/services" as const },
  { label: "Book a Service", href: "/book" as const },
  { label: "Event Planning", href: "/event-planning" as const },
  { label: "Franchise", href: "/franchise" as const },
  { label: "Blog", href: "/blog" as const },
  {
    label: "Professional Registration",
    href: "/register-professional" as const,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-foreground text-primary-foreground mt-16">
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="/assets/generated/mayahans-logo-transparent.dim_400x120.png"
              alt="MAYAHANS"
              className="h-10 w-auto object-contain brightness-0 invert mb-4"
            />
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              MAYAHANS — A chain of Virtual Clinics & Hospital providing
              compassionate home healthcare across India.
            </p>
            <p className="text-sm font-semibold text-white/80">
              All India:{" "}
              <a
                href="tel:8171516377"
                className="text-teal-light hover:text-white transition-colors"
              >
                8171516377
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* City Contacts */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              Contact by City
            </h4>
            <ul className="space-y-2">
              {cities.map((city) => (
                <li key={city.name} className="flex items-start gap-2">
                  <Phone className="h-3.5 w-3.5 mt-0.5 text-teal-light shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-white/90">
                      {city.name}:{" "}
                    </span>
                    {city.phones.map((phone, i) => (
                      <span key={phone}>
                        <a
                          href={`tel:${phone}`}
                          className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                          {phone}
                        </a>
                        {i < city.phones.length - 1 && (
                          <span className="text-white/40">, </span>
                        )}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Addresses */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              Our Locations
            </h4>
            <ul className="space-y-3">
              {addresses.map((address) => (
                <li key={address} className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 mt-0.5 text-teal-light shrink-0" />
                  <span className="text-sm text-white/70 leading-snug">
                    {address}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p>© {year} MAYAHANS Home Health. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with{" "}
            <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-light hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
