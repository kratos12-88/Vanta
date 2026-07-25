import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

const initial = {
  balance: "10000",
  riskPercent: "1",
  entryPrice: "1.0850",
  stopPrice: "1.0800",
};

function Field({ label, suffix, ...props }) {
  return (
    <label className="block">
      <span className="text-sm text-text-secondary">{label}</span>
      <div className="mt-2 flex items-center rounded-xl border border-border-strong bg-bg px-4 focus-within:border-accent">
        <input
          type="number"
          inputMode="decimal"
          step="any"
          className="w-full bg-transparent py-3 text-text outline-none placeholder:text-text-secondary/50"
          {...props}
        />
        {suffix && <span className="text-xs text-text-secondary">{suffix}</span>}
      </div>
    </label>
  );
}

export default function PositionSizeCalculator() {
  const [values, setValues] = useState(initial);

  const update = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const result = useMemo(() => {
    const balance = parseFloat(values.balance);
    const riskPercent = parseFloat(values.riskPercent);
    const entry = parseFloat(values.entryPrice);
    const stop = parseFloat(values.stopPrice);

    if (![balance, riskPercent, entry, stop].every((n) => Number.isFinite(n) && n > 0)) {
      return { error: "Enter valid positive numbers in every field." };
    }
    if (entry === stop) {
      return { error: "Entry price and stop-loss price cannot be equal." };
    }

    const riskAmount = balance * (riskPercent / 100);
    const stopDistance = Math.abs(entry - stop);
    const units = riskAmount / stopDistance;
    const lots = units / 100000;

    return {
      riskAmount,
      stopDistance,
      units,
      lots,
    };
  }, [values]);

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-dim text-accent">
          <Calculator size={18} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold text-text">Position Size Calculator</h3>
          <p className="text-xs text-text-secondary">Estimate position size from your risk parameters</p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field
          label="Account balance"
          suffix="USD"
          value={values.balance}
          onChange={update("balance")}
          min="0"
        />
        <Field
          label="Risk per trade"
          suffix="%"
          value={values.riskPercent}
          onChange={update("riskPercent")}
          min="0"
          max="100"
        />
        <Field label="Entry price" value={values.entryPrice} onChange={update("entryPrice")} min="0" />
        <Field label="Stop-loss price" value={values.stopPrice} onChange={update("stopPrice")} min="0" />
      </div>

      <div className="mt-8 rounded-xl border border-border bg-bg p-6">
        {result.error ? (
          <p role="alert" className="text-sm text-danger">
            {result.error}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wide">Amount at Risk</p>
              <p className="mt-1 font-display text-lg font-semibold text-accent">
                ${result.riskAmount.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wide">Stop Distance</p>
              <p className="mt-1 font-display text-lg font-semibold text-text">{result.stopDistance.toFixed(5)}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wide">Position Size</p>
              <p className="mt-1 font-display text-lg font-semibold text-text">
                {result.units.toLocaleString(undefined, { maximumFractionDigits: 0 })} units
              </p>
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wide">Approx. Lots</p>
              <p className="mt-1 font-display text-lg font-semibold text-text">{result.lots.toFixed(2)}</p>
            </div>
          </div>
        )}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-text-secondary/70">
        This calculator is an educational tool only. It estimates position size based on the figures you enter and
        a standard 100,000-unit lot. It does not account for leverage limits, broker margin requirements, or
        instrument-specific pip values, and does not constitute financial advice.
      </p>
    </div>
  );
}
