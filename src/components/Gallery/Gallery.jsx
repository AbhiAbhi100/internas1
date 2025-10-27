import React, { useState } from "react";
import "./Gallery.css";

const Gallery = () => {
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop",
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAddImage = () => {
    const newImageUrl = prompt("Enter image URL:");
    if (newImageUrl) {
      setImages([...images, newImageUrl]);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="gallery-widget">
      <div className="help-icon">?</div>

      <div className="gallery-header">
        <button className="gallery-title">Gallery</button>

        <div className="gallery-controls">
          <button className="add-image-btn" onClick={handleAddImage}>
            + ADD IMAGE
          </button>

          <div className="navigation-arrows">
            <button
              className="arrow-btn"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
            >
              ←
            </button>
            <button
              className="arrow-btn"
              onClick={handleNext}
              disabled={currentIndex >= images.length - 3}
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="gallery-content">
        <div className="grid-icon">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>

        <div className="images-container">
          <div
            className="images-slider"
            style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
          >
            {images.map((img, index) => (
              <div key={index} className="image-wrapper">
                <img src={img} alt={`Gallery ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
