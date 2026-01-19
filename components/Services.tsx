'use client';

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-12 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          Our Services
        </h2>
        <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-8 text-lg leading-relaxed">
          We offer a wide range of catering and event services including weddings, corporate events, live counters, and custom menus tailored to your needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="font-semibold mb-2">Weddings</h3>
            <p className="text-sm text-muted-foreground">Custom wedding menus, decor coordination and full-service catering.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="font-semibold mb-2">Corporate Events</h3>
            <p className="text-sm text-muted-foreground">Buffets, plated service, and on-site staff for conferences and company gatherings.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="font-semibold mb-2">Live Counters</h3>
            <p className="text-sm text-muted-foreground">Interactive live food stations with professional chefs for an engaging experience.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
