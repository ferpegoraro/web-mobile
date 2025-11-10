import Image from 'next/image';
import Link from 'next/link';
import KitsSection from '../components/kits/KitsSection';
import styles from './page.module.css';

// 1. O ARRAY 'const kits = [...]' FOI REMOVIDO DESTE ARQUIVO.
// Os dados agora são carregados pelo próprio KitsSection.

export default function Home() {
  return (
    <article className={styles.page}>
      <section className={styles.hero}>
        <header className={styles.heroContent}>
          <span className={styles.heroBadge}>Momentos inesquecíveis</span>
          <h1 className={styles.heroTitle}>
            Kits completos de decoração para transformar a sua festa.
          </h1>
          <p className={styles.heroSubtitle}>
            Escolha o kit ideal, reserve com facilidade e conte com a nossa equipe para entregar uma experiência memorável do início ao fim.
          </p>

          <nav className={styles.heroActions} aria-label="Ações principais">
            <Link href="#kits" className={styles.primaryAction}>
              Ver kits disponíveis
            </Link>
            <Link href="/contact" className={styles.secondaryAction}>
              Fale com a nossa equipe
            </Link>
          </nav>
        </header>

        <figure className={styles.heroIllustration}>
          <Image
            src="/assets/assets/neutral_theme3.png"
            alt="Mesa decorada com arco de balões e elementos coloridos"
            width={520}
            height={520}
            priority
            className={styles.heroImage}
          />
        </figure>
      </section>

      {/* 2. O componente agora é chamado SEM a prop 'kits'.
           Ele buscará seus próprios dados da API.
      */}
      <KitsSection sectionId="kits" />

      <section className={styles.process}>
        <h2 className={styles.processTitle}>Como funciona a locação</h2>
        <ol className={styles.processGrid}>
          <li className={styles.processCard}>
            <span className={styles.processStep}>1</span>
            <h3>Escolha o seu kit</h3>
            <p>
              Explore as opções e selecione a composição ideal para o seu evento.
            </p>
          </li>
          <li className={styles.processCard}>
            <span className={styles.processStep}>2</span>
            <h3>Reserve pelo site ou contato</h3>
            <p>
              Envie seus dados, datas e preferências. Entraremos em contato rapidamente.
            </p>
          </li>
          <li className={styles.processCard}>
            <span className={styles.processStep}>3</span>
            <h3>Receba e aproveite</h3>
            <p>
              Cuidamos de tudo para que você viva o momento com tranquilidade e alegria.
            </p>
          </li>
        </ol>
      </section>
    </article>
  );
}