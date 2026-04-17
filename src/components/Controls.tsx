import styles from "./Controls.module.css";

interface Props {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
}

const Controls = ({ isRunning, onToggle, onReset }: Props) => {
  return (
    <div className={styles.container}>
      <button
        onClick={onToggle}
        className={`${styles.playButton} ${
          isRunning ? styles.pauseAdjust : styles.playAdjust
        }`}
      >
        {isRunning ? "⏸" : "▶"}
      </button>

      <button onClick={onReset} className={styles.resetButton}>
        ↺
      </button>
    </div>
  );
};

export default Controls;
