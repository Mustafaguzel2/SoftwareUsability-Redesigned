import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface CarouselItem {
  id: string;
  title: string;
  description?: string;
  image: string;
  link?: string;
}

interface CarouselProps {
  items: CarouselItem[];
  autoPlayInterval?: number; // in milliseconds, default 6000 (6 seconds)
}

export const Carousel = ({ items, autoPlayInterval = 6000 }: CarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [items.length, autoPlayInterval]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  if (items.length === 0) return null;

  return (
    <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-xl">
      {/* Slide Container */}
      <div className="relative w-full h-full">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Enhanced banner with gradient overlay */}
            <div className="relative w-full h-full bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600">
              {/* Decorative pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '40px 40px'
                }}></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <div className="text-center px-8 max-w-4xl">
                  <div className="mb-4 inline-block bg-white bg-opacity-20 backdrop-blur-sm px-6 py-2 rounded-full animate-pulse">
                    <span className="text-white text-sm font-semibold">ÖZEL FIRSAT</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg">
                    {item.title}
                  </h2>
                  {item.description && (
                    <p className="text-xl md:text-2xl text-white drop-shadow-md mb-6">
                      {item.description}
                    </p>
                  )}
                  {item.link ? (
                    <Link
                      to={item.link}
                      className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
                    >
                      Hemen Keşfet
                    </Link>
                  ) : (
                    <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                      Hemen Keşfet
                    </button>
                  )}
                </div>
              </div>
              
              {/* Decorative shapes */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500 rounded-full opacity-20 blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-400 rounded-full opacity-20 blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full transition-all shadow-lg"
        aria-label="Önceki slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full transition-all shadow-lg"
        aria-label="Sonraki slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

