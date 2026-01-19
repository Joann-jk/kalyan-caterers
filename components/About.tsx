'use client';

import { ChefHat, Sparkles, UtensilsCrossed } from 'lucide-react';

const features = [
  {
    icon: UtensilsCrossed,
    title: 'Quality Ingredients',
    description: 'We source only the finest, freshest ingredients for every dish',
  },
  {
    icon: Sparkles,
    title: 'Professional Service',
    description: 'Expert team ensuring flawless execution and exceptional hospitality',
  },
  {
    icon: ChefHat,
    title: 'Custom Menus',
    description: 'Bespoke culinary creations tailored to your preferences and dietary needs',
  },
];

export default function About() {
  return (
  <section id="about" className="scroll-mt-24 py-12 px-4 bg-background">
      <div className="max-w-6xl mb-0 mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          About Us
        </h2>
        <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-0 text-lg leading-relaxed">
          With over 15 years of experience in catering and event services, Kalyan Caterers & Events has 
          earned a reputation for excellence in weddings, corporate events, and family functions. Our commitment 
          to quality, hygiene, and authentic flavors ensures every celebration is truly memorable.
        </p>
      </div>
    </section>
  );
}
