import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-2xl border-2 border-gray-300">
        <h1 className="text-4xl font-bold text-green-700 mb-4">Aptitude Quiz</h1>
        <p className="text-gray-600 mb-8">
          Test your aptitude — quick multiple choice questions.
        </p>

        <div className="flex gap-4">
          <Link href="/quiz">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg">
              Start Quiz
            </button>
          </Link>

          <Link href="/results">
            <button className="border border-gray-400 text-gray-600 px-6 py-3 rounded-lg hover:bg-gray-200">
              View Last Result
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
