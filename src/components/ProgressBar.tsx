interface ProgressBarProps {
  value: number;
  tone?: "violet" | "mint" | "blue";
}

export function ProgressBar({ value, tone = "violet" }: ProgressBarProps) {
  return (
    <div
      className={`progress-track progress-${tone}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progress ${value}%`}
    >
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
