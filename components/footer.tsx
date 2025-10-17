import Link from "next/link";
import { Facebook, Youtube, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-bold text-lg mb-3">{siteConfig.brand}</h3>
            <p className="text-sm text-gray-600 mb-4">
              Proudly serving runners & event communities.
            </p>
            <p className="text-sm text-gray-600 italic">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{siteConfig.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a
                  href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}
                  className="hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded break-all"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded p-1"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded p-1"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded p-1"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
