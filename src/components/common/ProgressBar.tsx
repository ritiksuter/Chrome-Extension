import React from "react";

interface ProgressBarProps {
  value: number; // 0-100
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value }) => {
  return (
    <div
      aria-hidden
      style={{ background: "#eee", borderRadius: 6, overflow: "hidden" }}
    >
      <div
        style={{
          width: `${Math.max(0, Math.min(100, value))}%`,
          background: "#4caf50",
          height: 8,
        }}
      />
    </div>
  );
};

export default ProgressBar;
