import React, { Suspense } from "react";
import Panel from "./components/Panel";

const CardapioApp = React.lazy(() => import("cardapio/CardapioApp"));
const PedidoApp = React.lazy(() => import("pedido/PedidoApp"));

export default function App() {
  return (
    <main className="container-wrap">
      <header className="container-header">
        <h1 className="container-title">Restaurante MFE</h1>
        <p className="container-subtitle">
          Container carregando micros independentes via Webpack Module Federation.
        </p>
      </header>

      <div className="container-grid">
        <Panel title="Micro CardÃ¡pio">
          <Suspense fallback={<div className="container-loading">Carregando CardÃ¡pio...</div>}>
            <CardapioApp />
          </Suspense>
        </Panel>

        <Panel title="Micro Pedido">
          <Suspense fallback={<div className="container-loading">Carregando Pedido...</div>}>
            <PedidoApp />
          </Suspense>
        </Panel>
      </div>
    </main>
  );
}


