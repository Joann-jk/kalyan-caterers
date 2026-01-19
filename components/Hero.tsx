'use client';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/gallery-8.jpeg')",
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-5xl font-bold text-white md:text-7xl lg:text-8xl text-balance">
          Kalyan Caterers & Events
        </h1>
        <p className="font-serif mt-6 max-w-2xl text-xl text-gray-100 md:text-2xl font-light text-balance">
         Real Taste of Kerala
        </p>
        <a href="#gallery" className="mt-12 inline-block bg-primary hover:bg-opacity-90 px-8 py-3 text-primary-foreground font-semibold text-lg transition-all duration-300 hover:scale-105">
          Explore Our Services
        </a>
      </div>
    </section>
  );
}
