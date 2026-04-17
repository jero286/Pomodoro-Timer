import { useState, useEffect, useRef } from "react";
import type { Mode, TimerConfig, TimerState } from "../types/index";

const DEFAULT_CONFIG: TimerConfig = {
  pomodoro: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

export const useTimer = () => {
  const [state, setState] = useState<TimerState>({
    mode: "pomodoro",
    secondsLeft: DEFAULT_CONFIG.pomodoro,
    isRunning: false,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(() => {
        setState((prev) => {
          if (prev.secondsLeft === 0) {
            clearInterval(intervalRef.current!);
            return { ...prev, isRunning: false };
          }
          return { ...prev, secondsLeft: prev.secondsLeft - 1 };
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current!);
    }

    return () => clearInterval(intervalRef.current!);
  }, [state.isRunning]);

  const toggle = () =>
    setState((prev) => ({ ...prev, isRunning: !prev.isRunning }));

  const reset = () =>
    setState((prev) => ({
      ...prev,
      isRunning: false,
      secondsLeft: DEFAULT_CONFIG[prev.mode],
    }));

  const changeMode = (mode: Mode) =>
    setState({
      mode,
      isRunning: false,
      secondsLeft: DEFAULT_CONFIG[mode],
    });

  return { state, toggle, reset, changeMode, config: DEFAULT_CONFIG };
};
