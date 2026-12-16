const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const organizer = await prisma.user.upsert({
    where: { email: "admin@ostimteknik.edu.tr" },
    update: {},
    create: { name: "Campus Club Admin", email: "admin@ostimteknik.edu.tr" }
  });

  await prisma.event.deleteMany();

  await prisma.event.createMany({
    data: [
      {
        title: "Web Dev Workshop",
        category: "Teknoloji",
        date: new Date("2026-10-24"),
        time: "14:00",
        location: "Ana Konferans Salonu",
        organizer: "Bilişim Topluluğu",
        capacity: 120,
        registered: 85,
        description: "Learn modern HTML & CSS responsive design basics.",
        organizerId: organizer.id
      },
      {
        title: "Gaming Night",
        category: "Sosyal",
        date: new Date("2026-10-28"),
        time: "18:30",
        location: "Öğrenci Merkezi",
        organizer: "E-Spor Kulübü",
        capacity: 80,
        registered: 64,
        description: "Esports tournaments and multiplayer party games.",
        organizerId: organizer.id
      },
      {
        title: "Career & Internship Talk",
        category: "Kariyer",
        date: new Date("2026-11-02"),
        time: "13:00",
        location: "B Blok Amfi",
        organizer: "Kariyer Merkezi",
        capacity: 150,
        registered: 110,
        description: "Insights on agile software methodologies and tech roles.",
        organizerId: organizer.id
      },
      {
        title: "AI & Cloud Meetup",
        category: "Teknoloji",
        date: new Date("2026-11-06"),
        time: "15:00",
        location: "Bilgisayar Lab 2",
        organizer: "Yazılım Topluluğu",
        capacity: 60,
        registered: 45,
        description: "Hands-on session with cloud deployments and web APIs.",
        organizerId: organizer.id
      }
    ]
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
