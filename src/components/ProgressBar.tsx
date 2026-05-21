import clsx from "clsx";

interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  size?: "sm" | "md" | "lg";
  showPercent?: boolean;
}

export default function ProgressBar({
  value,
  label,
  size = "md",
  showPercent = true,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-sm text-gray-400">{label}</span>
          )}
          {showPercent && (
            <span className="text-sm font-mono text-orange-400">
              {Math.round(clamped)}%
            </span>
          )}
        </div>
      )}
      <div
        className={clsx(
          "w-full rounded-full bg-gray-800 overflow-hidden",
          size === "sm" && "h-2",
          size === "md" && "h-3",
          size === "lg" && "h-5"
        )}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-orange-500 transition-all duration-500 ease-out"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
