import { useCountUp } from "../hooks/useCountUp";

export default function StatCounter({ value, suffix = "", label }) {
  const isDecimal = value % 1 !== 0;
  const { ref, value: animated } = useCountUp(value);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl sm:text-5xl font-bold text-gradient">
        {isDecimal ? animated.toFixed(2) : Math.round(animated)}
        {suffix}
      </div>
      <div className="mt-2 text-sm text-[var(--color-muted)] tracking-wide">{label}</div>
    </div>
  );
}
