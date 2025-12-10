import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const questions = [
  {
    question: "If 5 workers take 8 days to do a job, how many days will 10 workers take (same rate)?",
    options: ["10 days","4 days","8 days","16 days"],
    answer: 1
  },
  // ... (use the same set from in-memory API)
];

async function main() {
  await prisma.question.deleteMany({});
  for (const q of questions) {
    await prisma.question.create({ data: q as never });
  }
  console.log("Seeded questions.");
}
main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

  