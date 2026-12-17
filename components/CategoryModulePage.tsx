import type { RequestCategory } from "@prisma/client";
import CountryCompanyFilter from "@/components/CountryCompanyFilter";
import ModuleHeader from "@/components/ModuleHeader";
import RequestsTable from "@/components/RequestsTable";
import { getCountriesWithCompanies, listRequests, readFilters, type SearchParams } from "@/lib/queries";

type Props = {
  title: string;
  description: string;
  path: string;
  categories?: RequestCategory[]; // si se omite, muestra todas
  onlyOpen?: boolean; // solo pendientes y en proceso
  searchParams: SearchParams;
};

// Plantilla compartida por Solicitudes, Contratos, Permisología y Litigios:
// la misma tabla, pero filtrada por categoría.
export default async function CategoryModulePage({ title, description, path, categories, onlyOpen, searchParams }: Props) {
  const { countryId, companyId, where } = await readFilters(searchParams);
  const [countries, rows] = await Promise.all([
    getCountriesWithCompanies(),
    listRequests(where, categories),
  ]);
  const shown = onlyOpen ? rows.filter((r) => r.status !== "COMPLETADA") : rows;

  return (
    <div className="space-y-5">
      <ModuleHeader title={title} description={description} showNewButton />
      <CountryCompanyFilter action={path} countries={countries} countryId={countryId} companyId={companyId} />
      <p className="text-sm text-slate-600">{shown.length} resultado(s)</p>
      <RequestsTable rows={shown} />
    </div>
  );
}
