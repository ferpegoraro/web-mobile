# Contos de Festa

## Web Mobile

## Integrantes

- Matteo Domiciano Varnier -10390247

- Fernando Pegoraro Bilia – 10402097

- Rodrigo Barbosa – 10748173

## Protótipo

![Pagina Inicial](public/assets/Inicial.png)
![Pagina Sobre](public/assets/Sobre.png)
![Pagina Contato](public/assets/Contato.png)

## Motivação do projeto

A motivação central do projeto é que cada celebração merece ser única e inesquecível. A ideia de criar este espaço surgiu para facilitar a forma de apresentar os trabalhos de decoração de festas e tornar a escolha dos clientes ainda mais prática.

O objetivo é reunir em um só lugar todos os kits de festas completos, prontos para transformar momentos especiais em memórias duradouras. O compromisso do projeto é tornar cada festa prática, divertida e visualmente incrível, cuidando de todos os detalhes para que o cliente possa aproveitar o momento sem preocupações.

## Caráter extensionistas

O "Conto de Festas" foi concebido como uma iniciativa de extensão que conecta o conhecimento acadêmico (tecnologia, design e gestão) às necessidades reais do mercado local de festas. O projeto promove a aplicação prática do saber por meio do desenvolvimento de uma plataforma que organiza o portfólio, padroniza a apresentação de kits e facilita o atendimento, ampliando a visibilidade digital e a profissionalização do negócio.

Com isso, o site gera impacto social ao fortalecer um empreendimento local, melhorar processos (catálogo, orçamento e comunicação) e tornar o serviço mais acessível aos clientes. Ao mesmo tempo, oferece aos estudantes um ambiente de aprendizagem situada, envolvendo análise de requisitos, usabilidade, métricas de atendimento e melhoria contínua, em diálogo direto com a comunidade.

## A Vantagem de componentes ReactJS

A escolha de utilizar Next.js para este projeto oferece vantagens significativas sobre uma abordagem de HTML/CSS/JS tradicional, especialmente através de separar o codigo em componentes.

1. Reutilização de Código e Manutenção: Em um site tradicional, elementos repetidos como o cabeçalho e o rodapé precisariam ser copiados e colados em cada arquivo HTML. Se uma mudança fosse necessária (ex: adicionar um link no rodapé), seria preciso editar todos os arquivos.
   No React, criamos componentes únicos:

- `src/components/header/Header.js`

- `src/components/footer/Footer.js`

Esses componentes são importados uma única vez no arquivo de layout principal (`src/app/layout.js`), que ira aparecer todas as páginas. A manutenção é centralizada: uma mudança no Footer.js aplica-se instantaneamente a todo o site.

2. Encapsulamento de Lógica e Estado: A vantagem mais poderosa é vista no componente KitsSection. Este componente é responsável por toda a lógica de "selecionar um kit e mostrar seus detalhes".

- Gerenciamento de Estado (useState): O componente controla qual kit está selecionado usando um "estado" (selectedKitId). Quando o usuário clica em um botão, apenas esse estado é atualizado.

* Renderização Condicional: A coluna de detalhes do kit só é exibida se um kit estiver selecionado ({selectedKit && ...}).

* Props (Propriedades): O componente recebe a lista de kits (os dados) da página principal (page.js) como uma propriedade (ou "prop").

Em JavaScript tradicional, isso exigiria manipulação manual complexa do DOM (ex: document.getElementById), variáveis globais para rastrear o kit selecionado e muito mais código para sincronizar a UI com os dados. Com React, essa lógica é encapsulada, declarativa e muito mais fácil de depurar.

3. Estilização Escopada (CSS Modules): O projeto utiliza CSS Modules (ex: KitsSection.module.css). Isso significa que os nomes de classes CSS (como .grid ou .card) são automaticamente restritos apenas àquele componente, impedindo que os estilos de um componente "vazem" e afetem outros elementos do site.

## Trechos dos codigos

`src/app/layout.js`:

Este arquivo define a estrutura HTML base. Os componentes Header e Footer são colocados aqui para aparecerem em todas as páginas.

```
import "./globals.css";
// Importa os componentes reutilizáveis de cabeçalho e rodapé
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

export const metadata = {
  title: "Contos de Festas - Momentos Inesquecíveis",
  description: "Criando momentos inesquecíveis e transformando sonhos em realidade",
};

// RootLayout é o componente principal que envolve todo o site
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <section className="main-layout">
          {/* O Header sempre será renderizado no topo */}
          <Header />
          <main className="content">
            {/* "children" é o conteúdo da página atual (ex: Home, Sobre, Contato) */}
            {children}
          </main>
          {/* O Footer sempre será renderizado na parte inferior */}
          <Footer />
        </section>
      </body>
    </html>
  );
}
```

---

`src/app/page.js`

Esta é a página "Home". Ela define os dados dos kits e os passa para o componente KitsSection

```
import Image from 'next/image';
import Link from 'next/link';
// Importa o componente interativo que exibe os kits
import KitsSection from '../components/kits/KitsSection';
import styles from './page.module.css';

// DADOS: Em um app real, isso viria de uma API.
// Aqui, estão definidos estaticamente (hardcoded) no próprio arquivo.
const kits = [
{
id: 'kit-jardim-encantado',
name: 'Kit Jardim Encantado',
// ... outros dados do kit
items: [
'Painel floral com 2,5m',
'Mesa provençal completa',
// ...
],
},
{
id: 'kit-astronauta',
// ...
},
// ... outros kits
];

// Este é o componente da página Home
export default function Home() {
return (
<article className={styles.page}>
{/_ Seção Hero (Topo da página) _/}
<section className={styles.hero}>
{/_ ... conteúdo do hero ... _/}
</section>

      {/* Aqui o componente KitsSection é renderizado.
        Passamos a constante "kits" (definida acima) para dentro
        do componente através de uma "prop" chamada "kits".
      */}
      <KitsSection sectionId="kits" kits={kits} />

      {/* Seção "Como funciona" */}
      <section className={styles.process}>
        {/* ... conteúdo do processo ... */}
      </section>
    </article>

);
}
```

---

`src/components/kits/KitsSection.js`

Este é o componente mais complexo, pois gerencia seu próprio estado para lidar com a interatividade do usuário.

```
'use client'; // Diretiva do Next.js: Indica que este componente é interativo e roda no navegador (cliente).

// Importa hooks do React para gerenciar estado e otimizações
import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './KitsSection.module.css';

// O componente recebe "kits" e "sectionId" como propriedades (props) vindas do page.js
export default function KitsSection({ kits = [], sectionId }) {

  // HOOK DE ESTADO (useState):
  // Cria uma variável de estado "selectedKitId" para rastrear qual kit foi clicado.
  // O valor inicial é o ID do primeiro kit da lista, ou null se a lista estiver vazia.
  const [selectedKitId, setSelectedKitId] = useState(() => kits[0]?.id ?? null);

  // HOOK DE MEMORIZAÇÃO (useMemo):
  // "selectedKit" é um valor derivado.
  // O useMemo otimiza a performance: ele só vai recalcular (fazer o "find")
  // se "kits" ou "selectedKitId" mudarem.
  const selectedKit = useMemo(
    () => kits.find((kit) => kit.id === selectedKitId) ?? null,
    [kits, selectedKitId]
  );

  if (!kits.length) {
    return null; // Não renderiza nada se não houver kits
  }

  return (
    <section id={sectionId} className={styles.section}>
      <header className={styles.sectionHeader}>
        {/* ... cabeçalho da seção ... */}
      </header>

      <section className={styles.layout}>
        {/* LADO ESQUERDO: Grid de Kits Clicáveis */}
        <section className={styles.grid} role="list">
          {/* Faz um "loop" (map) na lista de kits recebida via props */}
          {kits.map((kit) => {
            const isActive = kit.id === selectedKitId; // Verifica se este é o kit ativo

            return (
              <button
                key={kit.id}
                type="button"
                className={`${styles.cardButton} ${isActive ? styles.active : ''}`}
                // EVENTO onClick: Atualiza o estado "selectedKitId" para o ID do kit clicado
                onClick={() => setSelectedKitId(kit.id)}
                aria-pressed={isActive}
              >
                <article className={styles.card} role="listitem">
                  {/* ... conteúdo do card (imagem, título, preço) ... */}
                </article>
              </button>
            );
          })}
        </section>

        {/* LADO DIREITO: Detalhes do Kit Selecionado */}
        {/* RENDERIZAÇÃO CONDICIONAL:
            Esta "aside" (barra lateral) só aparece se "selectedKit" não for nulo. */}
        {selectedKit && (
          <aside className={styles.details} aria-live="polite">
            <header className={styles.detailsHeader}>
              <span className={styles.detailsBadge}>Kit selecionado</span>
              {/* Mostra dados do kit selecionado */}
              <h3 className={styles.detailsTitle}>{selectedKit.name}</h3>
              <p className={styles.detailsSubtitle}>{selectedKit.description}</p>
            </header>

            {/* Loop (map) para listar os itens do kit selecionado */}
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
```

# Como foi feito o código

1. Projeto inteiro foi feito em um editor de código (Visual Studio Code)

2. Foi instalado o node.js

3. README.md para mostrar mais sobre o código

# Rodar o Código

1. Va para o editor

2. Abra o **Conto de festas**

3. npm install

4. Digite no terminal
   - `run dev run`
