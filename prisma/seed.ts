import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Empresas de ejemplo: ajusta nombres y taxId (RIF / NIT / cédula jurídica) a los reales.
const data = [
  {
    code: "VE",
    name: "Venezuela",
    currency: "VES",
    companies: ["FEBECA", "BEVAL", "PRISMA"],
  },
  {
    code: "CO",
    name: "Colombia",
    currency: "COP",
    companies: ["Empresa Colombia S.A.S."],
  },
  {
    code: "CR",
    name: "Costa Rica",
    currency: "CRC",
    companies: ["Empresa Costa Rica 1 S.A.", "Empresa Costa Rica 2 S.A."],
  },
];

async function main() {
  for (const c of data) {
    // upsert: el seed se puede correr varias veces sin duplicar
    const country = await prisma.country.upsert({
      where: { code: c.code },
      update: { name: c.name, currency: c.currency },
      create: { code: c.code, name: c.name, currency: c.currency },
    });

    for (const companyName of c.companies) {
      await prisma.company.upsert({
        where: { countryId_name: { countryId: country.id, name: companyName } },
        update: {},
        create: { name: companyName, countryId: country.id },
      });
    }
  }

  const [countries, companies] = await Promise.all([
    prisma.country.count(),
    prisma.company.count(),
  ]);
  console.log(`Seed listo: ${countries} países, ${companies} empresas.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
