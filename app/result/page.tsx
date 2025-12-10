"use client";
import React, { useEffect } from "react";
import { useQuizStore } from "../../stores/useQuizStore";
import ScoreCard from "../components/ScoreCard";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const score = useQuizStore(s => s.score);
  const questions = useQuizStore(s => s.questions);
  const reset = useQuizStore(s => s.reset);
  const calculateScore = useQuizStore(s => s.calculateScore);
  const router = useRouter();

  useEffect(() => {
    if (questions.length && score === 0) {
      // if score is not calculated yet, calculate (safety)
      calculateScore();
    }
  }, [score, questions, calculateScore]);

  if (!questions.length) {
    return <div className="mt-12 text-center">
      <p>No recent quiz taken. <button className="text-brand-500" onClick={() => router.push('/')}>Go home</button></p>
    </div>;
  }

  return (
    <div className="mt-12 space-y-6">
      <ScoreCard score={score} total={questions.length} />

      <div className="flex gap-3">
        <button onClick={() => { reset(); router.push('/quiz'); }} className="px-4 py-2 rounded-lg bg-brand-500 text-white">Retry</button>
        <button onClick={() => { reset(); router.push('/'); }} className="px-4 py-2 rounded-lg border border-neutralgray-300">Home</button>
      </div>
    </div>
  );
}
