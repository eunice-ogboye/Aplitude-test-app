import React from "react";

export default function ProgressBar({ value, max }: { value: number, max: number }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="w-full bg-neutralgray-200 rounded-full h-3">
      <div style={{ width: `${pct}%` }} className="h-3 rounded-full bg-gradient-to-r from-brand-400 to-brand-500"></div>
    </div>
  );
}
