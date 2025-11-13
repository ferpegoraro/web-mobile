"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./KitsSection.module.css";

export default function KitCardCarousel({
  images = [],
  alt = "Imagem do kit",
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const goToPrevious = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={styles.carousel}>
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className={`${styles.carouselButton} ${styles.prev}`}
          >
            &#10094;
          </button>
          <button
            onClick={goToNext}
            className={`${styles.carouselButton} ${styles.next}`}
          >
            &#10095;
          </button>
        </>
      )}

      <Image
        src={images[currentIndex]}
        alt={`${alt} - ${currentIndex + 1}`}
        width={320}
        height={200}
        className={styles.carouselImage}
        priority={currentIndex === 0}
      />
    </div>
  );
}
