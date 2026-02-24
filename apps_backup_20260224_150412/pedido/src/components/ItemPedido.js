import React from "react";

export default function ItemPedido({ item }) {
  return (
    <div className="pedido-item">
      <div className="pedido-item-left">
        <strong>{item.nome}</strong>
        <span className="pedido-item-qty">Qtd: {item.qtd}</span>
      </div>
      <span className="pedido-item-desc">{item.descricao}</span>
    </div>
  );
}
