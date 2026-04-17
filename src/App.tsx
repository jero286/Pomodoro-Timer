import { useTimer } from "./hooks/useTimer";
import Timer from "./components/Timer";
import Controls from "./components/Controls";
import ModeSelector from "./components/ModeSelector";

const BG_COLORS: Record<string, string> = {
  pomodoro: "#c0392b",
  short: "#27ae60",
  long: "#2980b9",
};

const App = () => {
  const { state, toggle, reset, changeMode, config } = useTimer();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BG_COLORS[state.mode],
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "sans-serif",
        transition: "background 0.6s ease",
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontSize: "24px",
          fontWeight: 500,
          marginBottom: "2rem",
        }}
      >
        Pomodoro
      </h1>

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
