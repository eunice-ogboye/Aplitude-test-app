import React from "react";

export default function ScoreCard({ score, total }: { score: number, total: number }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div className="bg-white p-6 rounded-2xl shadow border border-neutralgray-100 text-center">
      <h2 className="text-2xl font-semibold text-neutralgray-800 mb-2">Your Score</h2>
      <p className="text-4xl font-bold text-brand-500">{score} / {total}</p>
      <p className="mt-2 text-neutralgray-500">{pct}%</p>
    </div>
  );
}
