import React from "react";

export default function Panel({ title, children }) {
  return (
    <div className="container-panel">
      <div className="container-panel-header">
        <h3 className="container-panel-title">{title}</h3>
      </div>
      <div className="container-panel-body">{children}</div>
    </div>
  );
}