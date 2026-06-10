import { useState } from "react";
import Countdown from "./components/Countdown";
import styles from "./App.module.css";

function App() {
  const [date, setDate] = useState("");
  const [label, setLabel] = useState("");

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Hvor mange dager igjen?</h1>
      <p className={styles.subtitle}>
        Velg en dato, så regner jeg ut hvor lang tid som er igjen.
      </p>

      <div className={styles.form}>
        <input
          type="text"
          className={styles.input}
          placeholder="Navn på målet (f.eks. Konkurranse)"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <input
          type="date"
          className={styles.input}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {date && <Countdown targetDate={date} label={label} />}
    </div>
  );
}

export default App;