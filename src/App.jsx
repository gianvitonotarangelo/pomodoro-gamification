import { useState, useEffect } from "react";

const WORK_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;

// per sviluppo veloce puoi usare numeri più piccoli tipo 5 * 1 ecc.

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkPhase, setIsWorkPhase] = useState(true);
  const [remaining, setRemaining] = useState(WORK_DURATION);

  // Gamification
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [lastMessage, setLastMessage] = useState("");

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          // Se stiamo finendo una fase di lavoro, assegna premi
          if (isWorkPhase) {
            const newCompleted = completedPomodoros + 1;
            const newPoints = points + 10; // 10 punti per pomodoro
            const newLevel = 1 + Math.floor(newCompleted / 4); // ogni 4 pomodori, livello+

            setCompletedPomodoros(newCompleted);
            setPoints(newPoints);
            setLevel(newLevel);
            setLastMessage("Pomodoro completato! +10 punti 🎉");
          } else {
            setLastMessage("Pausa finita, torna al lavoro!");
          }

          const nextIsWork = !isWorkPhase;
          setIsWorkPhase(nextIsWork);
          return nextIsWork ? WORK_DURATION : BREAK_DURATION;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning, isWorkPhase, completedPomodoros, points]);

  const handleStartPause = () => {
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsWorkPhase(true);
    setRemaining(WORK_DURATION);
    // non resetto subito gamification: è come una “sessione di lavoro”
  };

  const handleHardReset = () => {
    setIsRunning(false);
    setIsWorkPhase(true);
    setRemaining(WORK_DURATION);
    setCompletedPomodoros(0);
    setPoints(0);
    setLevel(1);
    setLastMessage("");
  };

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "sans-serif",
        marginTop: "40px",
        maxWidth: "480px",
        marginInline: "auto",
        padding: "16px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h1>Pomodoro Gamificato</h1>

      <h2>{isWorkPhase ? "Fase di lavoro" : "Pausa"}</h2>
      <div style={{ fontSize: "48px", margin: "20px 0" }}>
        {formatTime(remaining)}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <button onClick={handleStartPause}>
          {isRunning ? "Pausa" : "Start"}
        </button>
        <button onClick={handleReset} style={{ marginLeft: "10px" }}>
          Reset timer
        </button>
        <button
          onClick={handleHardReset}
          style={{ marginLeft: "10px", backgroundColor: "#fdd" }}
        >
          Reset totale
        </button>
      </div>

      <div
        style={{
          backgroundColor: "#f5f5f5",
          padding: "12px",
          borderRadius: "8px",
          textAlign: "left",
        }}
      >
        <h3>Profilo giocatore</h3>
        <p>Livello: <strong>{level}</strong></p>
        <p>Punti: <strong>{points}</strong></p>
        <p>Pomodori completati: <strong>{completedPomodoros}</strong></p>
      </div>

      {lastMessage && (
        <p style={{ marginTop: "12px", fontStyle: "italic" }}>{lastMessage}</p>
      )}
    </div>
  );
}

export default App;

