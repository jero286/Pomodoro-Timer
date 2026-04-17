interface Props {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
}

const Controls = ({ isRunning, onToggle, onReset }: Props) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        marginTop: "2rem",
      }}
    >
      <button
        onClick={onToggle}
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          border: "none",
          background: "#fff",
          color: "#333",
          fontSize: "28px",
          cursor: "pointer",
        }}
      >
        {isRunning ? "⏸" : "▶"}
      </button>

      <button
        onClick={onReset}
        style={{
          background: "transparent",
          border: "none",
          color: "#ffffffaa",
          fontSize: "24px",
          cursor: "pointer",
        }}
      >
        ↺
      </button>
    </div>
  );
};

export default Controls;
