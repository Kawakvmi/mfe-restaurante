import React from "react";
import Button from "./Button";

export default function PratoCard({ prato, onAdicionar }) {
  return (
    <div className="cardapio-card">
      <div className="cardapio-card-header">
        <h3 className="cardapio-card-title">{prato.nome}</h3>
      </div>

      <p className="cardapio-card-desc">{prato.descricao}</p>

      <div className="cardapio-card-actions">
        <Button onClick={() => onAdicionar(prato)} title="Adicionar este prato ao pedido">
          Adicionar ao pedido
        </Button>
      </div>
    </div>
  );
}