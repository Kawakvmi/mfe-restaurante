import React, { useEffect, useMemo, useState } from "react";
import ItemPedido from "./components/ItemPedido";
import Button from "./components/Button";

const EVENT_ADD_TO_ORDER = "mfe:add-to-order";

export default function App() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    function onAdd(event) {
      const prato = event.detail;
      if (!prato || !prato.id) return;

      setItens((prev) => {
        const existe = prev.find((x) => x.id === prato.id);
        if (existe) return prev.map((x) => (x.id === prato.id ? { ...x, qtd: x.qtd + 1 } : x));
        return [...prev, { ...prato, qtd: 1 }];
      });
    }

    window.addEventListener(EVENT_ADD_TO_ORDER, onAdd);
    return () => window.removeEventListener(EVENT_ADD_TO_ORDER, onAdd);
  }, []);

  const total = useMemo(() => itens.reduce((acc, x) => acc + x.qtd, 0), [itens]);

  return (
    <section className="pedido-wrap">
      <div className="pedido-header">
        <div>
          <h2 className="pedido-title">Pedido</h2>
          <p className="pedido-subtitle">Itens adicionados: {total}</p>
        </div>

        <Button onClick={() => setItens([])} title="Limpar pedido">
          Limpar
        </Button>
      </div>

      {itens.length === 0 ? (
        <div className="pedido-empty">
          Nenhum item no pedido. Vá no Cardápio e clique em "Adicionar ao pedido".
        </div>
      ) : (
        <div className="pedido-list">
          {itens.map((item) => (
            <ItemPedido key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
