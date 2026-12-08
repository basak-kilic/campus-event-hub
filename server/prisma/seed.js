const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const organizer = await prisma.user.upsert({
    where: { email: "admin@ostimteknik.edu.tr" },
    update: {},
    create: { name: "Campus Club Admin", email: "admin@ostimteknik.edu.tr" }
  });

  await prisma.event.createMany({
    data: [
      {
        title: "Web Dev Workshop",
        date: new Date("2026-10-24"),
        description: "Learn modern HTML & CSS responsive design basics.",
        organizerId: organizer.id
      },
      {
        title: "Gaming Night",
        date: new Date("2026-10-28"),
        description: "Esports tournaments and multiplayer party games.",
        organizerId: organizer.id
      },
      {
        title: "Career & Internship Talk",
        date: new Date("2026-11-02"),
        description: "Insights on agile software methodologies and tech roles.",
        organizerId: organizer.id
      },
      {
        title: "AI & Cloud Meetup",
        date: new Date("2026-11-06"),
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