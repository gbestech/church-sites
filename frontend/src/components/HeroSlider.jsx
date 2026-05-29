import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroSlider = () => {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1438032005730-c779502df39b?ixlib=rb-4.0.3",
      title: "Welcome to Grace Church",
      subtitle: "A Place of Worship, Love, and Community",
      buttonText: "Join Us Sunday",
      buttonLink: "/events",
    },
    {
      image:
        "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?ixlib=rb-4.0.3",
      title: "Find Hope & Purpose",
      subtitle: "Experience God's Love in a Welcoming Community",
      buttonText: "Learn More",
      buttonLink: "/about",
    },
    {
      image:
        "https://images.unsplash.com/photo-1447078806655-40579c2520d6?ixlib=rb-4.0.3",
      title: "Grow in Faith",
      subtitle: "Join Our Bible Studies and Fellowships",
      buttonText: "View Sermons",
      buttonLink: "/sermons",
    },
    {
      image:
        "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?ixlib=rb-4.0.3",
      title: "Prayer Changes Everything",
      subtitle: "Join our weekly prayer meetings every Friday at 7PM",
      buttonText: "Pray With Us",
      buttonLink: "/contact",
    },
    {
      image:
        "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-4.0.3",
      title: "Youth Ministry",
      subtitle: "Building the next generation of leaders in faith",
      buttonText: "Learn More",
      buttonLink: "/about",
    },
    {
      image:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3",
      title: "Lift Your Voice in Worship",
      subtitle: "Powerful worship experiences every Sunday",
      buttonText: "Join Worship",
      buttonLink: "/events",
    },
    {
      image:
        "https://images.unsplash.com/photo-1542810634-71277d95dcbb?ixlib=rb-4.0.3",
      title: "Community Outreach",
      subtitle: "Serving our neighbors and spreading God's love",
      buttonText: "Get Involved",
      buttonLink: "/contact",
    },
    {
      image:
        "https://images.unsplash.com/photo-1501084291732-13b1ba7f0ebc?ixlib=rb-4.0.3",
      title: "Online Services",
      subtitle: "Watch live or catch up on past sermons",
      buttonText: "Watch Now",
      buttonLink: "/sermons",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          ></div>
          <div className="relative z-20 h-full flex items-center justify-center text-center text-white">
            <div className="max-w-3xl px-4">
              <h1 className="text-4xl md:text-7xl font-bold mb-4 animate-fade-in-up">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl mb-8 animate-fade-in-up animation-delay-200">
                {slide.subtitle}
              </p>
              <a
                href={slide.buttonLink}
                className="inline-block bg-church-gold text-church-navy px-6 md:px-8 py-2 md:py-3 rounded-lg font-semibold hover:bg-opacity-90 transition transform hover:scale-105"
              >
                {slide.buttonText}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/50 p-2 rounded-full hover:bg-black/75 transition"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/50 p-2 rounded-full hover:bg-black/75 transition"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 md:h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-church-gold w-6 md:w-8"
                : "bg-white/50 w-2 md:w-3"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
