import { prisma } from "@/lib/prisma";
import LegalRequestForm from "./LegalRequestForm";

export const dynamic = "force-dynamic";

export default async function NuevaSolicitudPage() {
  const countries = await prisma.country.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      currency: true,
      companies: { select: { id: true, name: true }, orderBy: { name: "asc" } },
    },
  });

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-slate-900">Nueva solicitud legal</h1>
      <p className="mt-1 text-sm text-slate-600">
        Registra una solicitud o tarea para cualquiera de las empresas del grupo.
      </p>
      <LegalRequestForm countries={countries} />
    </div>
  );
}
