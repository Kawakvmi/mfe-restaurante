import React from "react";
import { PRATOS } from "./data/pratos";
import PratoCard from "./components/PratoCard";

// Evento global para comunicação simples entre micros
const EVENT_ADD_TO_ORDER = "mfe:add-to-order";

export default function App() {
  function adicionarAoPedido(prato) {
    // Dispara um evento global com o prato no "detail"
    window.dispatchEvent(
      new CustomEvent(EVENT_ADD_TO_ORDER, {
        detail: prato
      })
    );
  }

  return (
    <section className="cardapio-wrap">
      <h2 className="cardapio-title">Cardápio</h2>
      <p className="cardapio-subtitle">Escolha seus pratos e adicione ao pedido.</p>

      <div className="cardapio-grid">
        {PRATOS.map((prato) => (
          <PratoCard key={prato.id} prato={prato} onAdicionar={adicionarAoPedido} />
        ))}
      </div>
    </section>
  );
}