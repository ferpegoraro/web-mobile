"use client"; // Obrigatório para usar Hooks como useParams, useState, useEffect

import { useState, useEffect } from "react";
import { useParams } from "next/navigation"; // Hook para ler os parâmetros da URL
import Image from "next/image";
// Você pode criar um CSS module específico para esta página se desejar
// import styles from './kitPage.module.css';

export default function KitDetailPage() {
  const params = useParams(); // Ex: { id: 'kit-astronauta' }
  const id = params.id;

  const [kit, setKit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Só executa a busca se o 'id' estiver disponível
    if (id) {
      async function fetchKitData() {
        try {
          setLoading(true);
          const response = await fetch(`/api/kits/${id}`);

          if (!response.ok) {
            throw new Error("Não foi possível carregar os dados do kit.");
          }

          const data = await response.json();
          setKit(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      }

      fetchKitData();
    }
  }, [id]); // O Hook executa novamente se o 'id' mudar

  // --- Renderização condicional ---

  if (loading) {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>Carregando detalhes do kit...</h1>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>Erro</h1>
        <p>{error}</p>
      </main>
    );
  }

  if (!kit) {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>Kit não encontrado</h1>
      </main>
    );
  }

  // --- Renderização do Kit ---
  // (Este é um JSX simples, sinta-se à livre para estilizar como quiser)
  return (
    <main style={{ padding: "2rem" }}>
      {/* Imagem Principal (usando a primeira imagem do array) */}
      {kit.images && kit.images.length > 0 && (
        <Image
          src={kit.images[0]}
          alt={kit.name}
          width={500}
          height={300}
          style={{ objectFit: "cover", borderRadius: "8px" }}
        />
      )}

      <span style={{ color: "#8B4A5C", fontWeight: "600" }}>{kit.theme}</span>
      <h1 style={{ fontSize: "2.5rem", margin: "0.5rem 0" }}>{kit.name}</h1>
      <p style={{ fontSize: "1.1rem", color: "#64748b" }}>{kit.description}</p>
      <strong
        style={{
          fontSize: "2rem",
          color: "#722E43",
          display: "block",
          margin: "1rem 0",
        }}
      >
        {kit.price}
      </strong>

      <h3>Itens inclusos:</h3>
      <ul style={{ paddingLeft: "20px", listStyle: "disc" }}>
        {kit.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}
