import styles from './page.module.css';

export default function Contact() {
  return (
    <main className={styles.page}>
      <header className={styles.sectionHeader}>
        <span className={styles.sectionBadge}>Contato</span>
        <h1 className={styles.sectionTitle}>Fale com a Contos de Festas</h1>
        <p className={styles.sectionSubtitle}>
          Quer reservar um kit, tirar dúvidas ou solicitar um orçamento personalizado? Escolha a melhor forma de
          falar com a nossa equipe. Estamos prontos para responder rapidamente.
        </p>
      </header>

      <section className={styles.contactGrid}>
        <article className={styles.contactCard}>
          <address className={styles.contactInfo}>
            <span className={styles.contactLabel}>WhatsApp</span>
            <strong className={styles.contactValue}>(11) 91234-5678</strong>
            <p>Atendimento de segunda a sábado, das 8h às 20h.</p>
          </address>

          <a
            href="https://wa.me/5511912345678"
            target="_blank"
            rel="noreferrer"
            className={styles.contactButton}
          >
            Iniciar conversa
          </a>
        </article>

        <aside className={styles.contactExtra}>
          <h3>Preferiu e-mail?</h3>
          <p>
            Envie sua mensagem para{' '}
            <a href="mailto:contato@contosdefestas.com">contato@contosdefestas.com</a> e retornamos em até um dia útil.
          </p>
          <ul>
            <li>Apresente data, local e tema desejado.</li>
            <li>Informe se deseja incluir itens extras ou personalizações.</li>
            <li>Receba um orçamento personalizado rapidamente.</li>
          </ul>
        </aside>
      </section>

      <section className={styles.infoList} aria-label="Outros canais">
        <article className={styles.infoItem}>
          <strong>Endereço</strong>
          <span>Rua das Festas, 123 - São Paulo/SP</span>
        </article>
        <article className={styles.infoItem}>
          <strong>Horário de atendimento</strong>
          <span>Segunda a sábado, das 8h às 20h</span>
        </article>
        <article className={styles.infoItem}>
          <strong>Prazo de resposta</strong>
          <span>Até 24h em dias úteis</span>
        </article>
      </section>

      <section className={styles.formSection} aria-labelledby="contact-form-title">
        <header className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>Formulário</span>
          <h2 id="contact-form-title" className={styles.sectionTitle}>Envie uma mensagem</h2>
          <p className={styles.sectionSubtitle}>
            Preencha os detalhes do seu evento e retornaremos com um orçamento personalizado.
          </p>
        </header>

        <form className={styles.formGrid}>
          <fieldset className={styles.field}>
            <label htmlFor="name">Nome completo</label>
            <input id="name" name="name" type="text" placeholder="Seu nome" required />
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" placeholder="voce@email.com" required />
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="phone">Telefone</label>
            <input id="phone" name="phone" type="tel" placeholder="(11) 90000-0000" />
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="eventDate">Data do evento</label>
            <input id="eventDate" name="eventDate" type="date" />
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="theme">Tema desejado</label>
            <input id="theme" name="theme" type="text" placeholder="Ex: Jardim Encantado" />
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="message">Mensagem</label>
            <textarea id="message" name="message" placeholder="Conte um pouco sobre sua festa"></textarea>
          </fieldset>
          <button type="submit" className={styles.submitButton}>
            Enviar mensagem
          </button>
        </form>
      </section>
    </main>
  );
}
