import React from "react";
import { MapPin, Phone, Clock, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-2">
              Huang's <span className="text-[#D4A017]">Restaurant</span>
            </h3>
            <p className="text-white/50 text-sm font-sans leading-relaxed">
              Authentic Chinese cuisine crafted with love in the heart of Glace Bay, Nova Scotia.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B91C1C] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B91C1C] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase text-[#D4A017] mb-5 font-sans font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-3 font-sans">
              {[
                { name: "Home", page: "Home" },
                { name: "Menu", page: "Menu" },
                { name: "About Us", page: "About" },
                { name: "Contact", page: "Contact" },
              ].map((link) => (
                <li key={link.page}>
                  <Link
                    to={createPageUrl(link.page)}
                    className="text-white/50 hover:text-[#D4A017] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase text-[#D4A017] mb-5 font-sans font-semibold">
              Hours
            </h4>
            <ul className="space-y-3 font-sans text-sm text-white/50">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4A017]" />
                Mon–Thu: 11 AM – 10 PM
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4A017]" />
                Fri–Sat: 11 AM – 11 PM
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4A017]" />
                Sun: 12 PM – 9 PM
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase text-[#D4A017] mb-5 font-sans font-semibold">
              Contact
            </h4>
            <ul className="space-y-3 font-sans text-sm text-white/50">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4A017] mt-0.5 shrink-0" />
                <span>Main Street, Glace Bay,<br />Nova Scotia, Canada</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4A017]" />
                <a href="tel:+19025551234" className="hover:text-[#D4A017] transition-colors">
                  (902) 555-1234
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/30 text-xs font-sans">
            © {new Date().getFullYear()} Huang's Restaurant. All rights reserved. | Glace Bay, Nova Scotia, Canada
          </p>
        </div>
      </div>
    </footer>
  );
}