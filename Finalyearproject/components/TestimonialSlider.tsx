import React, { useState, useEffect } from "react";

interface Testimonial {
  name: string;
  text: string;
  role?: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Aarav Sharma",
    text: "BookHub made it so easy to find affordable textbooks. The quality was great and delivery was fast!",
    role: "IIT Delhi Student",
  },
  {
    name: "Priya Singh",
    text: "I sold my old books and got instant payment. Highly recommend for all students!",
    role: "BITS Pilani Graduate",
  },
  {
    name: "Rohan Patel",
    text: "The recommendations helped me discover books I never knew I needed. Amazing platform!",
    role: "NIT Surat",
  },
  {
    name: "Sneha Gupta",
    text: "Customer support was very helpful. I got my doubts cleared quickly. Will use again!",
    role: "DU Student",
  },
  {
    name: "Vikram Joshi",
    text: "Great selection and easy browsing. The WhatsApp share feature is super useful!",
    role: "Jadavpur University",
  },
];

export default function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const visibleCount = 4;
  const cardWidth = 320;
  const gap = 20;

  // Infinite loop: duplicate testimonials for seamless scroll
  const loopedTestimonials = [...testimonials, ...testimonials];
  const totalCards = loopedTestimonials.length;

  // Animation state
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(timer);
  }, [active]);

  // True infinite loop logic
  function handleNext() {
    setIsAnimating(true);
    setActive((prev) => prev + 1);
  }
  function handlePrev() {
    setIsAnimating(true);
    setActive((prev) => prev - 1);
  }

  // When animation ends, reset index if at boundary
  useEffect(() => {
    if (!isAnimating) return;
    const handle = setTimeout(() => {
      setIsAnimating(false);
      // If at end, jump instantly to start
      if (active === testimonials.length) {
        setActive(0);
      }
      // If at start, jump instantly to end
      if (active === -1) {
        setActive(testimonials.length - 1);
      }
    }, 800); // match transition duration
    return () => clearTimeout(handle);
  }, [active, isAnimating]);

  // Calculate offset for smooth infinite scroll
  const offset = -(active * (cardWidth + gap));

  return (
    <div className="w-full max-w-[1200px] mx-auto mt-12 overflow-hidden">
      <div
        className="flex items-center"
        style={{
          width: `${totalCards * (cardWidth + gap)}px`,
          transform: `translateX(${offset}px)`,
          transition: isAnimating ? 'transform 0.8s cubic-bezier(0.77,0,0.18,1)' : 'none',
        }}
      >
        {loopedTestimonials.map((testimonial, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-xl transition-all duration-500 overflow-hidden border border-blue-400 flex flex-col justify-between"
            style={{
              minHeight: 220,
              width: cardWidth,
              marginRight: gap,
              transform: `scale(${idx === active ? 1.04 : 0.97})`,
              boxShadow: idx === active ? '0 8px 24px rgba(34,193,195,0.18), 0 0 0 2px #2563eb' : '0 4px 12px rgba(34,193,195,0.08)',
            }}
          >
            <div className="p-6 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full font-medium">Testimonial</span>
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1">{testimonial.name}</div>
                <div className="text-gray-700 text-sm mb-2">"{testimonial.text}"</div>
              </div>
              {testimonial.role && (
                <div className="text-xs text-gray-400 mt-2">{testimonial.role}</div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-6">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-blue-600 text-lg"
          aria-label="Previous testimonial"
        >
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>
        <button
          onClick={handleNext}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-blue-600 text-lg"
          aria-label="Next testimonial"
        >
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
