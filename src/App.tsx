import { useTimer } from "./hooks/useTimer";
import Timer from "./components/Timer";
import Controls from "./components/Controls";
import ModeSelector from "./components/ModeSelector";
import styles from "./App.module.css";

const BG_COLORS: Record<string, string> = {
  pomodoro: "#c0392b",
  short: "#27ae60",
  long: "#2980b9",
};

const App = () => {
  const { state, toggle, reset, changeMode, config } = useTimer();

  return (
    <div
      className={styles.container}
      style={{ background: BG_COLORS[state.mode] }}
    >
      <h1 className={styles.title}>Pomodoro</h1>

      <ModeSelector currentMode={state.mode} onChangeMode={changeMode} />

      <Timer
        secondsLeft={state.secondsLeft}
        totalSeconds={config[state.mode]}
        mode={state.mode}
      />

      <Controls isRunning={state.isRunning} onToggle={toggle} onReset={reset} />
    </div>
  );
};

export default App;
