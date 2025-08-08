import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import "/src/styles/PromoBanner.css";

export default function PromoBanner() {
  const [text] = useTypewriter({
    words: [
      "🔥 Big Sale Today – Up to 50% Off!",
      "🚚 Free Shipping on Orders Over $99!",
      "🛒 New Arrivals Just Dropped!",
      "💳 Secure Checkout, Shop with Confidence!"
    ],
    loop: 0, // infinite
    delaySpeed: 2500,
  });

  return (
    <div className="promo-banner d-flex align-items-center justify-content-center">
      <span>{text}</span>
      <Cursor cursorStyle="|" cursorColor="#cc4100d5" />
    </div>
  );
}
