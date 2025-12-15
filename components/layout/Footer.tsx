import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Instagram, Facebook } from "lucide-react";

const programLinks = [
  { name: "Applied AI for Business", href: "/programs/ai-business" },
  { name: "Health Sciences", href: "/programs/health-sciences" },
  { name: "Business Administration", href: "/programs/business-admin" },
  { name: "Technology", href: "/programs/technology" },
  { name: "Agric Business", href: "/programs/agric-business" },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Admissions", href: "/admissions" },
  { name: "Contact", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="NAIHT Logo"
                width={240}
                height={60}
                className="h-[60px] w-auto"
              />
            </div>
            <p className="text-sm text-gray-400 mb-4">
              New African Institute of Health & Technology
            </p>
            <p className="text-xs text-gray-500 font-mono">
              Reg.No 23-05684/NHA/MINESUP/DDES/ESUP/SDA/MF
            </p>
          </div>

          {/* Programs Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Programs</h3>
            <ul className="space-y-2">
              {programLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#0052FF] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-400">
                  Yaounde - ETOUG EBE next to BLING PRESSING, 300 meters from
                  the Baptist Hospital
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#0052FF]" />
                <a
                  href="tel:650792410"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  650-792-410
                </a>
              </div>
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://www.instagram.com/newafricaninstitute"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61577338931135"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} New African Institute of Health &
            Technology. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            <a
              href="https://newafricaninstitute.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              newafricaninstitute.org
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
