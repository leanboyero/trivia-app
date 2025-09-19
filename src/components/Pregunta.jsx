import React from "react";

export default function Pregunta({ pregunta, opciones, onRespuesta, index, total  }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h4>Pregunta {index + 1} de {total}</h4>
      <h2>{pregunta}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%",  maxWidth: "400px", margin: "0 auto", marginTop: "1rem" }}>
        {opciones.map((opcion, i) => (
          <button
            key={i}
            onClick={() => onRespuesta(i)}
            style={{
           padding: "1rem",
           fontSize: "1.2rem",
           cursor: "pointer",
           borderRadius: "10px",
           border: "1px solid #333",
        width: "100%"
      }}
          >
            {opcion}
          </button>
        ))}
      </div>
    </div>
  );
}