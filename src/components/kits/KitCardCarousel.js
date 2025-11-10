'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './KitsSection.module.css';

export default function KitCardCarousel({ images = [], alt = 'Imagem do kit' }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Funções para impedir que o clique no botão selecione o card
  const handleCarouselInteraction = (e) => {
    e.stopPropagation();
  };

  const goToPrevious = (e) => {
    e.stopPropagation();
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = (e) => {
    e.stopPropagation();
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (e, slideIndex) => {
    e.stopPropagation();
    setCurrentIndex(slideIndex);
  };

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className={styles.carousel}>
      {/* Botões de navegação (só aparecem se houver mais de 1 imagem) */}
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className={`${styles.carouselButton} ${styles.prev}`}
            aria-label="Imagem anterior"
          >
            &#10094;
          </button>
          <button
            onClick={goToNext}
            className={`${styles.carouselButton} ${styles.next}`}
            aria-label="Próxima imagem"
          >
            &#10095;
          </button>
        </>
      )}

      {/* A MUDANÇA PRINCIPAL ESTÁ AQUI:
        Removemos layout="fill" e voltamos a usar width={320} e height={200}.
        Isso informa ao Next.js o tamanho da imagem e previne problemas de layout.
      */}
      <Image
        src={images[currentIndex]}
        alt={`${alt} - Imagem ${currentIndex + 1} de ${images.length}`}
        width={320}
        height={200}
        className={styles.carouselImage}
        priority={currentIndex === 0} // Otimiza o carregamento da primeira imagem
      />

      {/* Pontos de Navegação (só aparecem se houver mais de 1 imagem) */}
      {images.length > 1 && (
        <div className={styles.dotsContainer} onClick={handleCarouselInteraction}>
          {images.map((_, slideIndex) => (
            <button
              key={slideIndex}
              onClick={(e) => goToSlide(e, slideIndex)}
              className={`${styles.dot} ${currentIndex === slideIndex ? styles.dotActive : ''}`}
              aria-label={`Ir para imagem ${slideIndex + 1}`}
            ></button>
          ))}
        </div>
      )}
    </div>
  );
}