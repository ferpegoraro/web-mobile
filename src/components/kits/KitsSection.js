'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './KitsSection.module.css';

export default function KitsSection({ kits = [], sectionId }) {
  const [selectedKitId, setSelectedKitId] = useState(() => kits[0]?.id ?? null);

  const selectedKit = useMemo(
    () => kits.find((kit) => kit.id === selectedKitId) ?? null,
    [kits, selectedKitId]
  );

  if (!kits.length) {
    return null;
  }

  return (
    <section
      id={sectionId}
      className={styles.section}
      aria-labelledby="kits-title"
    >
      <header className={styles.sectionHeader}>
        <h2 id="kits-title" className={styles.sectionTitle}>
          Escolha o kit perfeito para a sua festa
        </h2>
        <p className={styles.sectionSubtitle}>
          Explore nossas opções cuidadosamente montadas e selecione o kit que combina com o seu evento.
        </p>
      </header>

      <section className={styles.layout}>
        <section className={styles.grid} role="list">
          {kits.map((kit) => {
            const isActive = kit.id === selectedKitId;

            return (
              <button
                key={kit.id}
                type="button"
                className={`${styles.cardButton} ${isActive ? styles.active : ''}`}
                onClick={() => setSelectedKitId(kit.id)}
                aria-pressed={isActive}
              >
                <article className={styles.card} role="listitem">
                  <figure className={styles.imageWrapper}>
                    <Image
                      src={kit.image}
                      alt={`Imagem ilustrativa do ${kit.name}`}
                      width={320}
                      height={200}
                      className={styles.image}
                    />
                  </figure>

                  <section className={styles.cardContent}>
                    <span className={styles.cardTheme}>{kit.theme}</span>
                    <h3 className={styles.cardTitle}>{kit.name}</h3>
                    <p className={styles.cardDescription}>{kit.description}</p>
                    <span className={styles.cardPrice}>{kit.price}</span>
                  </section>
                </article>
              </button>
            );
          })}
        </section>

        {selectedKit && (
          <aside className={styles.details} aria-live="polite">
            <header className={styles.detailsHeader}>
              <span className={styles.detailsBadge}>Kit selecionado</span>
              <h3 className={styles.detailsTitle}>{selectedKit.name}</h3>
              <p className={styles.detailsSubtitle}>{selectedKit.description}</p>
            </header>

            <ul className={styles.detailsList}>
              {selectedKit.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <footer className={styles.detailsActions}>
              <span className={styles.detailsPrice}>{selectedKit.price}</span>
              <Link href="/contact" className={styles.reserveButton}>
                Reservar agora
              </Link>
            </footer>
          </aside>
        )}
      </section>
    </section>
  );
}
