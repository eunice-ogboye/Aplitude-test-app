import React from "react";
import { Question } from "../../stores/useQuizStore";
import { useQuizStore } from "../../stores/useQuizStore";

export default function QuestionCard({ q }: { q: Question }) {
  const currentIndex = useQuizStore(s => s.currentIndex);
  const selected = useQuizStore(s => s.selected);
  const selectAnswer = useQuizStore(s => s.selectAnswer);

  const sel = selected[currentIndex];

  return (
    <div className="bg-white shadow rounded-2xl p-6 border border-neutralgray-100">
      <h3 className="text-neutralgray-800 text-lg font-semibold mb-4">{q.question}</h3>

      <div className="space-y-3">
        {q.options.map((opt, i) => {
          const isSelected = sel === i;
          const base = "flex items-center p-3 rounded-lg cursor-pointer border";
          return (
            <div key={i}
                 onClick={() => selectAnswer(i)}
                 className={`${base} ${isSelected ? "bg-brand-100 border-brand-500" : "bg-neutralgray-50 border-neutralgray-200"}`}>
              <div className={`w-6 h-6 rounded-full mr-3 flex items-center justify-center ${isSelected ? "bg-brand-500 text-white" : "bg-white border-neutralgray-300"}`}>
                {i+1}
              </div>
              <div className="text-neutralgray-700">{opt}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
