'use client';

import { Mail, MapPin, Phone, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-24 bg-primary text-primary-foreground py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Kalyan Caterers & Events</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Creating unforgettable celebrations with authentic flavors and exceptional service since 2009.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span>+91 9947109992</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span>hello@kalyan-caterers.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5" />
                <span>Mekkadambu P.O Kadathy <br></br>Muvattupuzha, Ernakulam</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-primary-foreground text-primary p-3 rounded-full hover:scale-110 transition-transform duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-primary-foreground text-primary p-3 rounded-full hover:scale-110 transition-transform duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-primary-foreground text-primary p-3 rounded-full hover:scale-110 transition-transform duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <p className="text-center text-primary-foreground/70 text-sm">
            &copy; {currentYear} Kalyan Caterers & Events. All rights reserved. | Real Taste of Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
