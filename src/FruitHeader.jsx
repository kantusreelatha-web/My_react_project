import React, { useState, useEffect } from 'react';
import './FruitHeader.css';

const images = [
  { id: 1, src: '/apple.jfif', alt: 'Apple' },
  { id: 2, src: '/banana.jfif', alt: 'Banana' },
  { id: 3, src: '/grapes.jfif', alt: 'grapes' },
  { id: 4, src: '/guava.jfif', alt: 'Guava' },
  { id: 5, src: '/orange.jfif', alt: 'orange' },
  { id: 6, src: '/pineapple.jfif', alt: 'pineapple' },
  { id: 7, src: '/strawberry.jfif', alt: 'strawberry' },
  ];

const FruitHeader = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-content">
        
        <p>Get the best quality fruits at your doorstep</p>
      </div>
      <div className="header-slider">
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.alt}
            className={`header-image ${index === currentIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </header>
  );
};

export default FruitHeader;