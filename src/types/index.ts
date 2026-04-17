export type Mode = "pomodoro" | "short" | "long";

export interface TimerConfig {
  pomodoro: number;
  short: number;
  long: number;
}

export interface TimerState {
  mode: Mode;
  secondsLeft: number;
  isRunning: boolean;
}
