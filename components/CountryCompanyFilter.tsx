import Link from "next/link";

type Props = {
  action: string; // ruta de la página donde se aplica el filtro
  countries: { id: string; name: string; companies: { id: string; name: string }[] }[];
  countryId: string;
  companyId: string;
};

const selectClass =
  "mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900";

// Formulario simple: al pulsar "Filtrar" la página se recarga con el país/empresa elegidos.
export default function CountryCompanyFilter({ action, countries, countryId, companyId }: Props) {
  const selectedCountry = countries.find((c) => c.id === countryId);
  const visible = selectedCountry ? [selectedCountry] : countries;

  return (
    <form action={action} method="GET" className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor="pais" className="text-sm font-medium text-slate-700">País</label>
        <select id="pais" name="pais" defaultValue={countryId} className={selectClass}>
          <option value="">Todos los países</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="empresa" className="text-sm font-medium text-slate-700">Empresa</label>
        <select id="empresa" name="empresa" defaultValue={companyId} className={selectClass}>
          <option value="">Todas las empresas</option>
          {visible.map((c) => (
            <optgroup key={c.id} label={c.name}>
              {c.companies.map((co) => (
                <option key={co.id} value={co.id}>{co.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" className="rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
          Filtrar
        </button>
        {(countryId || companyId) && (
          <Link href={action} className="text-sm text-slate-600 underline">Quitar filtro</Link>
        )}
      </div>
    </form>
  );
}
