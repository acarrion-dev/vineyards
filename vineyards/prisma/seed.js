const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.vineyard.count();
  if (count > 0) {
    console.log(`Seed skipped: ${count} vineyard(s) already exist.`);
    return;
  }

  const data = [
    { name: "Chateau Margaux", region: "Bordeaux" },
    { name: "Domaine de la Romanée-Conti", region: "Burgundy" },
    { name: "Antinori", region: "Tuscany" },
    { name: "Penfolds", region: "Barossa Valley" },
  ];

  const result = await prisma.vineyard.createMany({ data });
  console.log(`Seeded ${result.count} vineyards.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
