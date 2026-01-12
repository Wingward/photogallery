"use client";

import "./globals.css";
import React, { useState } from "react";

export default function Page() {
  const images = [
    { id: 1, url: "https://picsum.photos/400/400?random=1" },
    { id: 2, url: "https://picsum.photos/400/400?random=2" },
    { id: 3, url: "https://picsum.photos/400/400?random=3" },
  ];

  const [index, setIndex] = useState(0);

  const nextImage = () => {
    if (index === images.length - 1) {
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  };

  const prevImage = () => {
    if (index === 0) {
      setIndex(images.length - 1);
    } else {
      setIndex(index - 1);
    }
  };

  return (
    <div>
      <header>   GALLERY</header>

      <main>
        <div className="container">
          <button onClick={prevImage} className="firstBtn">
            &#10094;
          </button>
          {images.map((image, curIndex) => (
            <img
              key={image.id}
              src={image.url}
              className={`carousel ${curIndex === index ? "active" : ""}`}
            />
          ))}
          <button onClick={nextImage} className="secondBtn">
            &#10095;
          </button>
        </div>
      </main>
    </div>
  );
}
