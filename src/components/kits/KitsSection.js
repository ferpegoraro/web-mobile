"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./KitsSection.module.css";
import KitCardCarousel from "./KitCardCarousel";

export default function KitsSection({ sectionId }) {
  const [kits, setKits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedKitId, setSelectedKitId] = useState(null);

  useEffect(() => {
    async function fetchKits() {
      try {
        const response = await fetch("/api/kits");
        if (!response.ok) {
          throw new Error("Não foi possível carregar os kits.");
        }
        const data = await response.json();
        setKits(data);

        if (data.length > 0) {
          setSelectedKitId(data[0].id);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchKits();
  }, []);

  const selectedKit = useMemo(
    () => kits.find((kit) => kit.id === selectedKitId) ?? null,
    [kits, selectedKitId]
  );

  // ... (os estados de loading, error e if (kits.length === 0) permanecem iguais) ...
  if (loading) {
    return (
      <section id={sectionId} className={styles.section}>
        <header className={styles.sectionHeader}>
          <h2 id="kits-title" className={styles.sectionTitle}>
            Escolha o kit perfeito para a sua festa
          </h2>
          <p className={styles.sectionSubtitle}>Carregando opções...</p>
        </header>
      </section>
    );
  }

  if (error) {
    return (
      <section id={sectionId} className={styles.section}>
        <header className={styles.sectionHeader}>
          <h2 id="kits-title" className={styles.sectionTitle}>
            Escolha o kit perfeito para a sua festa
          </h2>
          <p className={styles.sectionSubtitle}>
            Erro ao carregar kits: {error}
          </p>
        </header>
      </section>
    );
  }

  if (kits.length === 0) {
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
          Explore nossas opções cuidadosamente montadas e selecione o kit que
          combina com o seu evento.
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
                className={`${styles.cardButton} ${
                  isActive ? styles.active : ""
                }`}
                onClick={() => setSelectedKitId(kit.id)}
                aria-pressed={isActive}
              >
                <article className={styles.card} role="listitem">
                  <figure className={styles.imageWrapper}>
                    {/* 2. Substituir o <Image> pelo <KitCardCarousel> */}
                    <KitCardCarousel images={kit.images} alt={kit.name} />
                  </figure>

                  <section className={styles.cardContent}>
                    <span className={styles.cardTheme}>{kit.theme}</span>
                    <Link
                      href={`/kits/${kit.id}`}
                      style={{ textDecoration: "none", color: "inherit" }} // Para o link não ficar azul
                    >
                      <h3 className={styles.cardTitle}>{kit.name}</h3>
                    </Link>
                    <p className={styles.cardDescription}>{kit.description}</p>
                    <span className={styles.cardPrice}>{kit.price}</span>
                  </section>
                </article>
              </button>
            );
          })}
        </section>

        {/* O painel de detalhes da direita continua funcionando como antes */}
        {selectedKit && (
          <aside className={styles.details} aria-live="polite">
            <header className={styles.detailsHeader}>
              <span className={styles.detailsBadge}>Kit selecionado</span>
              <h3 className={styles.detailsTitle}>{selectedKit.name}</h3>
              <p className={styles.detailsSubtitle}>
                {selectedKit.description}
              </p>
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
