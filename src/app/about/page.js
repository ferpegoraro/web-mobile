import styles from './page.module.css';

export default function About() {
  return (
    <main className={styles.page}>
      <header className={styles.sectionHeader}>
        <span className={styles.sectionBadge}>Sobre a Contos de Festas</span>
        <h1 className={styles.sectionTitle}>Histórias contadas através da decoração</h1>
        <p className={styles.sectionSubtitle}>
          Somos apaixonados por criar experiências memoráveis. Cada kit é pensado com carinho para
          transformar seu evento em um momento único, com ambientações completas e cheias de personalidade.
        </p>
      </header>

      <section className={styles.aboutGrid}>
        <article className={styles.aboutCard}>
          <h2>Curadoria exclusiva</h2>
          <p>
            Selecionamos peças, cores e texturas que contam histórias e encantam convidados de todas as idades.
          </p>
        </article>
        <article className={styles.aboutCard}>
          <h2>Equipe dedicada</h2>
          <p>
            Cuidamos da entrega, montagem e retirada dos itens, para que você aproveite cada detalhe sem preocupações.
          </p>
        </article>
        <article className={styles.aboutCard}>
          <h2>Flexibilidade</h2>
          <p>
            Adaptamos composições e acessórios conforme o espaço e o estilo da sua celebração.
          </p>
        </article>
      </section>

    </main>
  );
}
