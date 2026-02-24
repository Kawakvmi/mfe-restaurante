import React from "react";

export default function Button({ children, onClick, title }) {
  return (
    <button className="cardapio-btn" onClick={onClick} title={title} type="button">
      {children}
    </button>
  );
}