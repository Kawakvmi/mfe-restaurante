# Microfrontends - Restaurante (React + Webpack Module Federation)

## Apps
- Container (host): http://localhost:3000
- Cardápio (remote): http://localhost:3001
- Pedido (remote): http://localhost:3002

## Rodar
\\\ash
npm install
npm run start
\\\

## Comunicação
- Cardápio dispara: window.dispatchEvent(new CustomEvent("mfe:add-to-order", { detail: prato }))
- Pedido escuta o evento e atualiza o estado local do pedido