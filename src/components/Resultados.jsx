import React from "react";

export default function Resultados({ correctas, total, onAcreditar }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h2>Respondiste {correctas}/{total} correctamente</h2>
      <p>El operador puede acreditar los puntos:</p>
      <div style={{ display: "flex", justifyContent: "center",  flexWrap: "wrap", gap: "1rem", marginTop: "1rem" }}>
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            onClick={() => onAcreditar(num)}
            style={{
              padding: "1rem",
              fontSize: "1.2rem",
              cursor: "pointer",
              borderRadius: "50%",
              width: "60px",
              height: "60px",
            }}
          >
            {num}
          </button>
        ))}
        
      </div>
    </div>
  );
}