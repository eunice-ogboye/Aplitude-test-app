import { create } from "zustand";

type Question = {
  id: string;
  question: string;
  options: string[];
  answer: number;
};

interface QuizState {
  questions: Question[];
  currentIndex: number;
  selected: Record<string, number | null>;
  score: number;

  timer: number;
  tick: () => void;
  resetTimer: () => void;

  setQuestions: (qs: Question[]) => void;
  selectOption: (id: string, option: number) => void;
  next: () => void;
  prev: () => void;
  calculateScore: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  questions: [],
  currentIndex: 0,
  selected: {},
  score: 0,

  timer: 15,

  tick: () => {
    const { timer } = get();
    if (timer > 0) {
      set({ timer: timer - 1 });
    }
  },

  resetTimer: () => set({ timer: 15 }),

  setQuestions: (qs) => set({ questions: qs }),

  selectOption: (id, option) =>
    set((state) => ({
      selected: { ...state.selected, [id]: option }
    })),

  next: () => {
    const { currentIndex, questions } = get();
    if (currentIndex < questions.length - 1) {
      set({ currentIndex: currentIndex + 1, timer: 15 });
    }
  },

  prev: () => {
    const { currentIndex } = get();
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1, timer: 15 });
    }
  },

  calculateScore: () => {
    const { questions, selected } = get();
    let score = 0;
    questions.forEach((q) => {
      if (selected[q.id] === q.answer) score++;
    });
    set({ score });
  }
}));
