"use client";

import { ChevronLeft, ChevronRight} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export const metadata = {
  title: 'Testimonials | BrainBoosters',
  alternates: {
    canonical: 'https://www.brainboosterz.com/#testimonials',
  },
};

const testimonials = [
  {
    quote:
      "I couldn't believe I was getting trained by a top institute right from my village. This platform gave me everything I needed to land a job interview at a tech firm.",
    author: "Aarti, B.Tech Graduate, Madurai",
  },
  {
    quote:
      "I couldn’t believe I was getting trained by mentors from top institutes right from my village. The coaching felt personal, structured, and incredibly clear. This platform gave me everything I needed to land an interview at a leading tech startup!",
    author: "Sneha R., B.E Graduate, Tirunelveli",
  },
  {
    quote:"What stood out was the feedback. Real, honest, and actionable. The mock interviews and coding drills were tailored to my weak spots. I walked into my placement interview with confidence—and came out with an offer!",
    author:"Ravi T., Computer Science Graduate, Trichy"
  },
  {
    quote:"Coming from a non-tech background, I thought it was too late for me. But the step-by-step coaching, from fundamentals to system design, made the impossible feel doable. I just cleared my first tech round at a product company!",
    author:"Megha S., Final Year BBA Student, Salem"
  },
  {
    quote:"Big coaching centers never reached our college. Brainbooster did. I got mentored by engineers from Google and Flipkart who actually cared. This platform helped me build a strong portfolio and crack interviews that I thought were out of reach.",
    author:"Ali K., Career Switcher, Erode"
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState<null | 'left' | 'right'>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [autoplay] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setDirection(null);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);
  
  const pauseAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  
  // Handle user interactions
  const handleUserInteraction = (action: { (): void; (): void; (): void; (): void; }) => {
    if (isTransitioning) return;
    
    // Pause autoplay when user interacts
    pauseAutoplay();
    
    // Perform the requested action
    action();
  };

  // Setup automatic scrolling
  useEffect(() => {
    if (!autoplay || isHovering) {
      pauseAutoplay();
      return;
    }
    
    const startAutoplay = () => {
      intervalRef.current = setInterval(() => {
        if (!isTransitioning) {
          setDirection('right');
          setIsTransitioning(true);
          setTimeout(() => {
            setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));
          }, 300);
        }
      }, 5000); // Change testimonial every 5 seconds
    };
    
    startAutoplay();
    
    // Clear interval on component unmount or when autoplay changes
    return () => {
      pauseAutoplay();
    };
  }, [autoplay, isTransitioning, isHovering]);

  const prev = () => {
    handleUserInteraction(() => {
      setDirection('left'); // When going to previous item, we slide from left to right
      setIsTransitioning(true);
      setTimeout(() => {
        setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
      }, 300);
    });
  };

  const next = () => {
    handleUserInteraction(() => {
      setDirection('right'); // When going to next item, we slide from right to left
      setIsTransitioning(true);
      setTimeout(() => {
        setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));
      }, 300);
    });
  };

  const getSlideClass = () => {
    if (!direction) return '';
    if (direction === 'right') {
      return isTransitioning ? 'animate-slide-right' : '';
    } else {
      return isTransitioning ? 'animate-slide-left' : '';
    }
  };

  return (
    <section className="container1 bg-[#ECF6FC] " id="testimonials">
      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-12 max-w-[140rem] mx-auto">
        {/* Left: Heading */}
        <div className="md:w-1/2 w-full mb-8 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#515151] leading-normal md:leading-relaxed">
            From our <br />
            Brainboosters <br />
            community...
          </h2>
          <div className="text-lg md:text-base text-black">
            Here&apos;s what our community members<br className="hidden md:block"/> 
            had to say about their learning<br className="hidden md:block"/>
            experience
          </div>
        </div>
        
        {/* Right: Testimonial */}
        <div 
          className="md:w-1/2 w-full flex flex-col items-center"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="flex items-center justify-center gap-4 mb-2 relative overflow-hidden">
            {/* Prev Arrow */}
            <button
              className="rounded-full bg-[#dedede] hover:bg-[#cccccc] transition p-2 z-10"
              aria-label="Previous testimonial"
              onClick={prev}
              type="button"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            
            {/* Quote & Text */}
            <div className={`flex flex-col items-start transition-all duration-300 ${getSlideClass()}`}>
              <Image
              src='/SVG/qoutes.svg'
              alt=""
              width={50}
              height={50}
              />
              <p className="text-xl md:text-2xl font-medium max-w-xl mb-4">
                {testimonials[idx].quote}
              </p>
              <div className="text-base mt-2 self-end">- {testimonials[idx].author}</div>
            </div>
            
            {/* Next Arrow */}
            <button
              className="rounded-full bg-[#dedede] hover:bg-[#cccccc] transition p-2 z-10"
              aria-label="Next testimonial"
              onClick={next}
              type="button"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>
          
          {/* Pagination dots and autoplay control */}
          <div className="flex items-center gap-4 mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`h-2 rounded-full transition-all ${
                    i === idx ? 'w-6 bg-gray-700' : 'w-2 bg-gray-400'
                  }`}
                  onClick={() => {
                    handleUserInteraction(() => {
                      if (i > idx) {
                        setDirection('right');
                      } else if (i < idx) {
                        setDirection('left');
                      }
                      setIsTransitioning(true);
                      setTimeout(() => setIdx(i), 300);
                    });
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  type="button"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideOutLeft {
          0% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(-100%); opacity: 0; }
        }
        
        @keyframes slideInRight {
          0% { transform: translateX(100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
          0% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes slideInLeft {
          0% { transform: translateX(-100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        
        .animate-slide-right {
          animation: slideOutLeft 0.3s forwards, slideInRight 0.3s 0.3s forwards;
        }
        
        .animate-slide-left {
          animation: slideOutRight 0.3s forwards, slideInLeft 0.3s 0.3s forwards;
        }
      `}</style>
    </section>
  );
}
