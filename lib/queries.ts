import type { Prisma, RequestCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

// Lee el país y la empresa elegidos en el filtro (vienen en la dirección de la página)
export async function readFilters(searchParams: SearchParams) {
  const sp = await searchParams;
  const countryId = first(sp.pais);
  const companyId = first(sp.empresa);
  const where: Prisma.LegalRequestWhereInput = {};
  if (countryId) where.countryId = countryId;
  if (companyId) where.companyId = companyId;
  return { countryId, companyId, where };
}

export function getCountriesWithCompanies() {
  return prisma.country.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      companies: { select: { id: true, name: true }, orderBy: { name: "asc" } },
    },
  });
}

export function listRequests(where: Prisma.LegalRequestWhereInput, categories?: RequestCategory[]) {
  return prisma.legalRequest.findMany({
    where: { ...where, ...(categories ? { category: { in: categories } } : {}) },
    orderBy: { createdAt: "desc" },
    include: { company: true, country: true },
  });
}

export type RequestRow = Awaited<ReturnType<typeof listRequests>>[number];
