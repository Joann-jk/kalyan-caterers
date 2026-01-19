'use client';

import Image from 'next/image';

const galleryItems = [
  {
    src: '/gallery-1.jpeg',
    alt: 'Wedding catering setup with elegant table arrangements',
    title: 'Wedding Catering',
  },
  
 
  {
    src: '/gallery-4.jpeg',
    alt: 'Live food counter ',
    title: 'Table Arrangements',
  },
  {
    src: '/gallery-5.jpeg',
    alt: 'Live food counter with professional chefs',
    title: 'Live food counter',
  },
  {
    src: '/gallery-6.jpeg',
    alt: 'Event decoration with floral arrangements and premium table settings',
    title: 'Event Decorations',
  },
  {
    src: '/gallery-7.jpeg',
    alt: 'Event decoration with floral arrangements and premium table settings',
    title: 'Floral Arrangements',
  },
  
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 py-8 px-4 mt-0 bg-white">
      <div className="max-w-6xl mt-0 mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          Our Gallery
        </h2>
        <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
          Browse through our portfolio of stunning catering events and setups
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg h-80 group cursor-pointer"
            >
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end justify-start">
                <div className="p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-serif text-2xl font-bold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
