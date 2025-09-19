import React, { useState } from "react";
import Inicio from "./components/Inicio";
import Pregunta from "./components/Pregunta";
import Resultados from "./components/Resultados";
import preguntas from "./data/preguntas.json";


 function App() {
  const [fase, setFase] = useState("inicio");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [puntaje, setPuntaje] = useState(0);

  const [registro, setRegistro] = useState([]);

  const handleStart = () => {
    setFase("pregunta");
    setCurrentIndex(0);
    setPuntaje(0);

  }   



  const handleRespuesta = (index) => {
    if (index === preguntas[currentIndex].correcta) {
      setPuntaje(puntaje + 1);
    }
    const nextIndex = currentIndex + 1;
    if (nextIndex < preguntas.length) {
      setCurrentIndex(nextIndex);
    } else {
      setFase("resultados");
    }
  };

  const handleAcreditar = (puntos) => {
    const participanteId = `P${Date.now()}`;
    setRegistro([...registro, { participanteId, puntos }]);
     alert(`Se acreditaron ${puntos} puntos al participante ${participanteId}`);
    setFase("inicio");
  };  

  const handleReset = () => {
  setFase("inicio");
  setCurrentIndex(0);
  setPuntaje(0);
  };

  return (
    <div style={{
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  padding: "1rem",
  boxSizing: "border-box"
}}>
      {fase === "inicio" && <Inicio onStart={handleStart} />}
      {fase === "pregunta" && (
        <Pregunta
          pregunta={preguntas[currentIndex].pregunta}
          opciones={preguntas[currentIndex].opciones}
          onRespuesta={handleRespuesta}
          index={currentIndex}
          total={preguntas.length}
        />
      )}
{fase === "resultados" && (
  <div style={{ textAlign: "center" }}>
    <Resultados
      correctas={puntaje}
      total={preguntas.length}
      onAcreditar={handleAcreditar}
    />
    <button
      onClick={handleReset}
      style={{
        marginTop: "2rem",
        padding: "1rem 2rem",
        fontSize: "1.1rem",
        cursor: "pointer",
        borderRadius: "8px",
      }}
    >
      Siguiente participante
    </button>
  </div>
)}
      <div style={{ marginTop: "2rem", width: "100%", maxWidth: "600px" }}>
        <h3>Registro de Participantes</h3>
        {registro.length === 0 ? (
          <p>No hay participantes registrados.</p>
        ) : (
          <ul>
            {registro.map((entry) => (
              <li key={entry.participanteId}>
                {entry.participanteId}: {entry.puntos} puntos
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}   

export default App;






