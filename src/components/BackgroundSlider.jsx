import React, { useState, useEffect } from "react";
import bg1 from "../assets/bg1.jpg";
import bg2 from "../assets/bg2.jpg";
import bg3 from "../assets/bg3.jpeg";
import "/src/styles/BackgroundSlider.css";

const slides = [
  {
    bg: bg1,
    smallText: "Limited Time Offer",
    bigText: "Up to 50% OFF on Summer Collection",
    buttonText: "Shop Summer",
  },
  {
    bg: bg2,
    smallText: "New Arrivals",
    bigText: "Discover Our Latest Gadgets",
    buttonText: "Explore Gadgets",
  },
  {
    bg: bg3,
    smallText: "Exclusive Deals",
    bigText: "Save Big on Electronics",
    buttonText: "Shop Electronics",
  },
];

export default function BackgroundSlider() {
  const [index, setIndex] = useState(0);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // On first load, show text after small delay
    const initTimeout = setTimeout(() => setShowText(true), 1200);
    return () => clearTimeout(initTimeout);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowText(false); // hide text before slide change

      // Wait for slide animation (~1s), then change slide and show text
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % slides.length);
        setTimeout(() => {
          setShowText(true);
        }, 400); // text fade-up delay after slide is visible
      }, 900); // slide out duration
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slider-alt">
      {slides.map((slide, i) => {
        const position =
          i === index
            ? "active"
            : i === (index - 1 + slides.length) % slides.length
            ? "prev"
            : "inactive";

        return (
          <div
            key={i}
            className={`slide ${position}`}
            style={{ backgroundImage: `url(${slide.bg})` }}
          >
            <div className="bg-overlay" />
            <div
              className={`bg-slider-content ${position === "active" && showText ? "text-visible" : "text-hidden"}`}
            >
              <div className="top-badges">
                <span className="top-badge">🚚 Free Shipping Today</span>
                <span className="top-badge">🎁 Buy 1 Get 1 Free</span>
              </div>
              <p className="small-text">{slide.smallText}</p>
              <h1 className="big-text">{slide.bigText}</h1>
              <button className="btn-warning">{slide.buttonText}</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
