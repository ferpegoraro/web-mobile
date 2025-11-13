import { NextResponse } from "next/server";

const kits = [
  {
    id: "kit-jardim-encantado",
    name: "Kit Jardim Encantado",
    theme: "Tema feminino",
    description:
      "Flores delicadas, tons pastel e uma decoração pensada para transformar qualquer ambiente em um verdadeiro jardim mágico.",
    price: "R$ 520",
    images: [
      "/assets/assets/girl_theme.svg",
      "/assets/assets/girl_theme2.png",
      "/assets/assets/girl_theme3.png",
    ],
    items: [
      "Painel floral com 2,5m",
      "Mesa provençal completa",
      "Acessórios decorativos temáticos",
      "Kit de iluminação suave",
      "Suportes para doces e bolo",
    ],
  },
  {
    id: "kit-astronauta",
    name: "Kit Pequeno Astronauta",
    theme: "Tema masculino",
    description:
      "Explore o espaço com uma decoração cheia de estrelas, planetas e elementos interativos para os aventureiros mirins.",
    price: "R$ 480",
    images: [
      "/assets/assets/boy_theme.svg",
      "/assets/assets/boy_theme2.png",
      "/assets/assets/boy_theme3.png",
    ],
    items: [
      "Backdrop estelar com 2m",
      "Mobiliário temático",
      "Totens de foguete e astronauta",
      "Iluminação com pontos de LED",
      "Suportes para brigadeiros e cupcakes",
    ],
  },
  {
    id: "kit-arco-iris",
    name: "Kit Arco-Íris dos Sonhos",
    theme: "Tema neutro",
    description:
      "Cores vibrantes, elementos lúdicos e um visual alegre para celebrar com muita energia e personalidade.",
    price: "R$ 510",
    images: [
      "/assets/assets/neutral_theme.svg",
      "/assets/assets/neutral_theme2.png",
      "/assets/assets/neutral_theme3.png",
    ],
    items: [
      "Estrutura com arco orgânico",
      "Mesa de doces modular",
      "Tapete temático colorido",
      "Elementos suspensos decorativos",
      "Kit completo de display para doces",
    ],
  },
];

// Esta função GET manipulará requisições para /api/kits/[id]
export async function GET(request, { params }) {
  // O 'params' contém os segmentos dinâmicos da URL, neste caso, 'id'
  const { id } = await params;

  // Encontra o kit no array
  const kit = kits.find((k) => k.id === id);

  // Se o kit não for encontrado, retorna um erro 404
  if (!kit) {
    return NextResponse.json(
      { message: "Kit não encontrado" },
      { status: 404 }
    );
  }

  // Se o kit for encontrado, retorna os dados
  return NextResponse.json(kit);
}
