import "./globals.css";

export const metadata = {
  title: "Quiz App",
  description: "Learn React + Zustand + Next.js + Tailwind CSS v4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
