import CountryCompanyFilter from "@/components/CountryCompanyFilter";
import ModuleHeader from "@/components/ModuleHeader";
import RequestsTable from "@/components/RequestsTable";
import { getCountriesWithCompanies, listRequests, readFilters, type SearchParams } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function InicioPage({ searchParams }: { searchParams: SearchParams }) {
  const { countryId, companyId, where } = await readFilters(searchParams);
  const [countries, rows] = await Promise.all([getCountriesWithCompanies(), listRequests(where)]);

  const count = (fn: (r: (typeof rows)[number]) => boolean) => rows.filter(fn).length;
  const cards = [
    { label: "Total de solicitudes", value: rows.length },
    { label: "Pendientes", value: count((r) => r.status === "PENDIENTE") },
    { label: "En proceso", value: count((r) => r.status === "EN_PROCESO") },
    { label: "Completadas", value: count((r) => r.status === "COMPLETADA") },
  ];
  const groups = [
    { label: "Contratos", value: count((r) => r.category === "CONTRATO_LABORAL" || r.category === "CONTRATO_COMERCIAL") },
    { label: "Permisología", value: count((r) => r.category === "PERMISOLOGIA") },
    { label: "Litigios", value: count((r) => r.category === "LITIGIO") },
  ];

  return (
    <div className="space-y-6">
      <ModuleHeader title="Inicio" description="Resumen general. Usa el filtro para ver un país o una empresa." showNewButton />
      <CountryCompanyFilter action="/inicio" countries={countries} countryId={countryId} companyId={companyId} />

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-600">{c.label}</p>
            <p className="mt-1 text-3xl font-semibold text-slate-900">{c.value}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-3 gap-3">
        {groups.map((g) => (
          <div key={g.label} className="rounded-lg bg-slate-100 p-3 text-center">
            <p className="text-xl font-semibold text-slate-900">{g.value}</p>
            <p className="text-xs text-slate-600">{g.label}</p>
          </div>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-slate-900">Últimas solicitudes</h2>
        <RequestsTable rows={rows.slice(0, 5)} />
      </section>
    </div>
  );
}
