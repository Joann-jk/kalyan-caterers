'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-primary border-b border-primary/30 shadow-lg'
          : 'bg-white/10 backdrop-blur-md border-b border-white/20'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Kalyan Caterers & Events Logo"
            width={48}
            height={48}
            className="rounded-lg object-cover"
          />
          <div className="hidden sm:block">
            <h2
              className={`font-serif font-bold text-lg transition-colors ${
                isScrolled ? 'text-white' : 'text-white'
              }`}
            >
              Kalyan
            </h2>
            <p
              className={`text-xs transition-colors ${
                isScrolled ? 'text-white/80' : 'text-gray-200'
              }`}
            >
              Caterers & Events
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#about"
            className={`transition-colors font-medium ${
              isScrolled ? 'text-white/90 hover:text-white' : 'text-white/80 hover:text-white'
            }`}
          >
            About
          </a>
         
          <a
            href="#gallery"
            className={`transition-colors font-medium ${
              isScrolled ? 'text-white/90 hover:text-white' : 'text-white/80 hover:text-white'
            }`}
          >
            Gallery
          </a>
          <a
            href="#contact"
            className={`transition-colors font-medium ${
              isScrolled ? 'text-white/90 hover:text-white' : 'text-white/80 hover:text-white'
            }`}
          >
            Contact
          </a>
        </div>

        {/* CTA Button */}
        
      </nav>
    </header>
  );
}
