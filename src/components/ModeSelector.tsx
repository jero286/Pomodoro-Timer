import type { Mode } from "../types";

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
    <div style={{ display: "flex", gap: "8px", marginBottom: "2rem" }}>
      {(Object.keys(LABELS) as Mode[]).map((mode) => (
        <button
          key={mode}
          onClick={() => onChangeMode(mode)}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: currentMode === mode ? 600 : 400,
            background: currentMode === mode ? "#fff" : "transparent",
            color: currentMode === mode ? "#333" : "#ffffffaa",
          }}
        >
          {LABELS[mode]}
        </button>
      ))}
    </div>
  );
};

export default ModeSelector;
