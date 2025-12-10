"use client";
import React, { useEffect } from "react";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";
import { useQuizStore } from "../../stores/useQuizStore";
import { useRouter } from "next/navigation";

export default function QuizPage() {
  const setQuestions = useQuizStore(s => s.setQuestions);
  const questions = useQuizStore(s => s.questions);
  const currentIndex = useQuizStore(s => s.currentIndex);
  const next = useQuizStore(s => s.next);
  const prev = useQuizStore(s => s.prev);
  const calculateScore = useQuizStore(s => s.calculateScore);
  const selected = useQuizStore(s => s.selected);

  const timer = useQuizStore(s => s.timer);
  const tick = useQuizStore(s => s.tick);

  const router = useRouter();

  useEffect(() => {
    fetch("/api/questions")
      .then(r => r.json())
      .then(qs => setQuestions(qs));
  }, [setQuestions]);

  // run timer every 1 second
  useEffect(() => {
    const interval = setInterval(() => tick(), 1000);
    return () => clearInterval(interval);
  }, [tick]);

  // auto move to next question
  useEffect(() => {
    if (timer === 0) {
      if (currentIndex < questions.length - 1) {
        next();
      } else {
        calculateScore();
        router.push("/result");
      }
    }
  }, [timer]);

  if (!questions.length) {
    return <div className="mt-12 text-center">Loading questions…</div>;
  }

  const q = questions[currentIndex];

  return (
    <div className="mt-8 space-y-6">
      {/* Timer Bar */}
      <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-600 transition-all"
          style={{ width: `${(timer / 15) * 100}%` }}
        ></div>
      </div>

      <div className="text-right text-gray-600 font-bold">
        ⏳ {timer}s
      </div>

      <QuestionCard q={q} />
    </div>
  );
}
