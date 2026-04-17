import type { Mode } from "../types";
import styles from "./ModeSelector.module.css";

interface Props {
  currentMode: Mode;
  onChangeMode: (mode: Mode) => void;
}

const LABELS: Record<Mode, string> = {
  pomodoro: "Pomodoro",
  short: "Descanso corto",
  long: "Descanso largo",
};

const ModeSelector = ({ currentMode, onChangeMode }: Props) => {
  return (
    <div className={styles.container}>
      {(Object.keys(LABELS) as Mode[]).map((mode) => (
        <button
          key={mode}
          onClick={() => onChangeMode(mode)}
          className={`${styles.button} ${currentMode === mode ? styles.active : ""}`}
        >
          {LABELS[mode]}
        </button>
      ))}
    </div>
  );
};

export default ModeSelector;
