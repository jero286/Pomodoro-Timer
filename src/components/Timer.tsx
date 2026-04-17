import type { Mode } from "../types";

interface Props {
  secondsLeft: number;
  totalSeconds: number;
  mode: Mode;
}

const COLORS: Record<Mode, string> = {
  pomodoro: "#f87171",
  short: "#34d399",
  long: "#60a5fa",
};

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
};

const Timer = ({ secondsLeft, totalSeconds, mode }: Props) => {
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const progress = secondsLeft / totalSeconds;
  const strokeDashoffset = circumference * (1 - progress);
  const color = COLORS[mode];

  return (
    <div style={{ position: "relative", width: "280px", height: "280px" }}>
      <svg width="280" height="280" style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx="140"
          cy="140"
          r={radius}
          fill="none"
          stroke="#ffffff22"
          strokeWidth="8"
        />
        <circle
          cx="140"
          cy="140"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 1s linear" }}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "56px",
            fontWeight: 700,
            color: "#fff",
            margin: 0,
          }}
        >
          {formatTime(secondsLeft)}
        </p>
        <p
          style={{
            fontSize: "14px",
            color: "#ffffffaa",
            margin: 0,
            marginTop: "4px",
          }}
        >
          {mode === "pomodoro" ? "Enfocate" : "Descansa"}
        </p>
      </div>
    </div>
  );
};

export default Timer;
