import type { Mode } from "../types";
import styles from "./Timer.module.css";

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
    <div className={styles.container}>
      <svg width="280" height="280" className={styles.svg}>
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
          className={styles.progressTrack}
        />
      </svg>

      <div className={styles.info}>
        <p className={styles.time}>{formatTime(secondsLeft)}</p>
        <p className={styles.label}>
          {mode === "pomodoro" ? "Enfocate" : "Descansá"}
        </p>
      </div>
    </div>
  );
};

export default Timer;
