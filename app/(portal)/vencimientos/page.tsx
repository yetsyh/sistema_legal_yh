import ModuleHeader, { SampleNotice } from "@/components/ModuleHeader";
import { SAMPLE_DEADLINES } from "@/lib/sampleData";

export default function VencimientosPage() {
  const today = new Date();
  const days = (iso: string) => Math.ceil((new Date(iso).getTime() - today.getTime()) / 86_400_000);

  return (
    <div className="space-y-5">
      <ModuleHeader title="Vencimientos y Alertas" description="Fechas límite y renovaciones próximas, de la más cercana a la más lejana." />
      <SampleNotice />
      <ul className="space-y-3">
        {SAMPLE_DEADLINES.map((d) => {
          const left = days(d.date);
          const urgent = left <= 30;
          return (
            <li key={d.id} className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
              <div>
                <p className="font-medium text-slate-900">{d.what}</p>
                <p className="text-sm text-slate-600">{d.company} · {d.country} · {d.kind}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-700">{d.date}</p>
                <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${urgent ? "bg-red-100 text-red-800" : "bg-slate-100 text-slate-700"}`}>
                  {left < 0 ? "Vencido" : `Faltan ${left} días`}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
