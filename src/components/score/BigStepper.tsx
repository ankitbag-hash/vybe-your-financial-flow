import { useEffect, useId, useState } from "react";

/**
 * Big, thumb-friendly money/number control: a stepper row plus a slider.
 * Designed for one-handed use at 390px. Works on the paper surface and on
 * the deep ink surface (`onInk`).
 */
export function BigStepper({
  label,
  hint,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  format,
  onInk = false,
  hideLabel = false,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  format?: (n: number) => string;
  onInk?: boolean;
  hideLabel?: boolean;
}) {
  const id = useId();
  const [text, setText] = useState<string>(String(value));

  useEffect(() => {
    setText(String(value));
  }, [value]);

  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  const bump = (dir: 1 | -1) => onChange(clamp(Math.round((value + dir * step) / step) * step));

  const labelCls = onInk ? "text-on-inkwell-soft" : "text-ink-soft";
  const boxCls = onInk
    ? "border-inkwell-line bg-inkwell-2 focus-within:border-jade/70 focus-within:ring-jade/20"
    : "border-line bg-cream focus-within:border-jade/60 focus-within:ring-jade/15";
  const textCls = onInk ? "text-on-inkwell" : "text-ink";
  const btnCls = onInk
    ? "border-inkwell-line text-on-inkwell active:bg-inkwell hover:border-jade/60"
    : "border-line text-ink active:bg-cream-2 hover:border-jade/50";

  return (
    <div>
      <label htmlFor={id} className={hideLabel ? "sr-only" : `block text-[11px] font-mono uppercase tracking-widest ${labelCls}`}>
        {label}
      </label>
      <div
        className={`${hideLabel ? "" : "mt-2 "}flex items-center gap-2 rounded-2xl border px-2 py-2 transition-all focus-within:ring-2 ${boxCls}`}
      >
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => bump(-1)}
          className={`shrink-0 h-12 w-12 rounded-xl border text-xl leading-none transition-colors ${btnCls}`}
        >
          −
        </button>
        <div className="flex-1 min-w-0 flex items-baseline justify-center gap-1">
          {prefix ? <span className={`num text-xl ${labelCls}`}>{prefix}</span> : null}
          <input
            id={id}
            inputMode="numeric"
            value={text}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^\d]/g, "");
              setText(raw);
              onChange(clamp(raw ? Number(raw) : 0));
            }}
            onBlur={() => setText(String(value))}
            className={`num w-full bg-transparent text-center text-3xl outline-none ${textCls}`}
            aria-label={label}
          />
          {suffix ? <span className={`text-[11px] font-mono uppercase ${labelCls}`}>{suffix}</span> : null}
        </div>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => bump(1)}
          className={`shrink-0 h-12 w-12 rounded-xl border text-xl leading-none transition-colors ${btnCls}`}
        >
          +
        </button>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`vybe mt-3 w-full ${onInk ? "on-ink" : ""}`}
        aria-label={`${label} slider`}
      />
      {(hint || format) && (
        <div className={`mt-1 flex justify-between text-[10px] font-mono uppercase tracking-wide ${labelCls}`}>
          <span>{hint}</span>
          {format ? <span>{format(value)}</span> : null}
        </div>
      )}
    </div>
  );
}
