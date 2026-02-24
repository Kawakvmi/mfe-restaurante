import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// Permite rodar o micro sozinho (sem o container)
const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
}