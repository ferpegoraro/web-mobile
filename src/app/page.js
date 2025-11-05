import Image from 'next/image';
import Link from 'next/link';
import KitsSection from '../components/kits/KitsSection';
import styles from './page.module.css';

const kits = [
  {
    id: 'kit-jardim-encantado',
    name: 'Kit Jardim Encantado',
    theme: 'Tema feminino',
    description:
      'Flores delicadas, tons pastel e uma decoração pensada para transformar qualquer ambiente em um verdadeiro jardim mágico.',
    price: 'R$ 520',
    image: '/assets/assets/girl_theme2.png',
    items: [
      'Painel floral com 2,5m',
      'Mesa provençal completa',
      'Acessórios decorativos temáticos',
      'Kit de iluminação suave',
      'Suportes para doces e bolo',
    ],
  },
  {
    id: 'kit-astronauta',
    name: 'Kit Pequeno Astronauta',
    theme: 'Tema masculino',
    description:
      'Explore o espaço com uma decoração cheia de estrelas, planetas e elementos interativos para os aventureiros mirins.',
    price: 'R$ 480',
    image: '/assets/assets/boy_theme3.png',
    items: [
      'Backdrop estelar com 2m',
      'Mobiliário temático',
      'Totens de foguete e astronauta',
      'Iluminação com pontos de LED',
      'Suportes para brigadeiros e cupcakes',
    ],
  },
  {
    id: 'kit-arco-iris',
    name: 'Kit Arco-Íris dos Sonhos',
    theme: 'Tema neutro',
    description:
      'Cores vibrantes, elementos lúdicos e um visual alegre para celebrar com muita energia e personalidade.',
    price: 'R$ 510',
    image: '/assets/assets/neutral_theme2.png',
    items: [
      'Estrutura com arco orgânico',
      'Mesa de doces modular',
      'Tapete temático colorido',
      'Elementos suspensos decorativos',
      'Kit completo de display para doces',
    ],
  },
];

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

      <KitsSection sectionId="kits" kits={kits} />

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
