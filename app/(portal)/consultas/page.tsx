import ModuleHeader, { SampleNotice } from "@/components/ModuleHeader";
import { SAMPLE_EXTERNAL } from "@/lib/sampleData";

export default function ConsultasPage() {
  return (
    <div className="space-y-5">
      <ModuleHeader title="Consultas externas" description="Consultas enviadas a asesores o abogados externos y su estado." />
      <SampleNotice />
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Tema</th>
              <th className="px-4 py-3">Despacho / asesor</th>
              <th className="px-4 py-3">País</th>
              <th className="px-4 py-3">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {SAMPLE_EXTERNAL.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-medium text-slate-900">{c.topic}</td>
                <td className="px-4 py-3">{c.firm}</td>
                <td className="px-4 py-3">{c.country}</td>
                <td className="px-4 py-3">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
