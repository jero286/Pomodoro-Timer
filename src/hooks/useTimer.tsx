import { useState, useEffect, useRef } from "react";
import useSound from "use-sound";
import type { Mode, TimerConfig, TimerState } from "../types";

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
  const isRunningRef = useRef(false);
  const [playBeep, { stop: stopBeep }] = useSound("/pomodoro-beeping.wav");

  const toggle = () => {
    if (isRunningRef.current) {
      stopBeep();
      isRunningRef.current = false;
      setState((prev) => ({ ...prev, isRunning: false }));
    } else {
      stopBeep();
      isRunningRef.current = true;
      setState((prev) => ({
        ...prev,
        isRunning: true,
        secondsLeft:
          prev.secondsLeft === 0 ? DEFAULT_CONFIG[prev.mode] : prev.secondsLeft,
      }));
    }
  };

  const reset = () => {
    stopBeep();
    isRunningRef.current = false;
    setState((prev) => ({
      ...prev,
      isRunning: false,
      secondsLeft: DEFAULT_CONFIG[prev.mode],
    }));
  };

  const changeMode = (mode: Mode) => {
    stopBeep();
    isRunningRef.current = false;
    setState({
      mode,
      isRunning: false,
      secondsLeft: DEFAULT_CONFIG[mode],
    });
  };

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(() => {
        setState((prev) => {
          if (prev.secondsLeft === 0) {
            clearInterval(intervalRef.current!);
            isRunningRef.current = false;
            playBeep();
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

  return { state, toggle, reset, changeMode, config: DEFAULT_CONFIG };
};
