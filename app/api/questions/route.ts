import { NextResponse } from "next/server";

const QUESTIONS = [
  {
    id: "q1",
    question: "If 5 workers take 8 days to do a job, how many days will 10 workers take (same rate)?",
    options: ["10 days", "4 days", "8 days", "16 days"],
    answer: 1
  },
  {
    id: "q2",
    question: "Find the next number in the sequence: 2, 6, 12, 20, ?",
    options: ["30", "28", "24", "26"],
    answer: 3
  },
  {
    id: "q3",
    question: "What is 15% of 200?",
    options: ["20", "30", "25", "35"],
    answer: 1
  },
  {
    id: "q4",
    question: "If a train travels 120 km in 1.5 hours, its speed is:",
    options: ["80 km/h", "70 km/h", "90 km/h", "100 km/h"],
    answer: 0
  },
  {
    id: "q5",
    question: "Which is the smallest fraction?",
    options: ["1/3", "1/4", "1/5", "1/6"],
    answer: 3
  },
  {
    id: "q6",
    question: "If x + 3 = 9, what is x?",
    options: ["12", "6", "3", "9"],
    answer: 1
  },
  {
    id: "q7",
    question: "Complete: 3, 9, 27, ___",
    options: ["54", "64", "81", "72"],
    answer: 2
  },
  {
    id: "q8",
    question: "If a:b = 2:3 and b:c = 4:5, what is a:c?",
    options: ["8:15", "2:5", "8:10", "4:7.5"],
    answer: 0
  },
  {
    id: "q9",
    question: "Which angle is complementary to 35°?",
    options: ["55°", "45°", "65°", "75°"],
    answer: 0
  },
  {
    id: "q10",
    question: "Find the average of 5, 10, 15, 20:",
    options: ["12.5", "10", "15", "13"],
    answer: 0
  }
];

export function GET() {
  return NextResponse.json(QUESTIONS);
}
