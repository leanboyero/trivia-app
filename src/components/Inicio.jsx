import React from "react";

export default function Inicio({ onStart }) {
    return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Bienvenido a la Trivia</h1>
      <button
        onClick={onStart}
        style={{
          padding: "1rem 2rem",
          fontSize: "1.2rem",
          cursor: "pointer",
          marginTop: "1rem",
        }}
        >
        Comenzar Trivia
      </button>
    </div>
    );
}   
