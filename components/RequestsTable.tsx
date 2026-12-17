import { CATEGORY_LABELS, STATUS_LABELS } from "@/lib/categories";
import type { RequestRow } from "@/lib/queries";

const statusStyle = {
  PENDIENTE: "bg-amber-100 text-amber-800",
  EN_PROCESO: "bg-blue-100 text-blue-800",
  COMPLETADA: "bg-green-100 text-green-800",
} as const;

export default function RequestsTable({ rows }: { rows: RequestRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
        No hay solicitudes para mostrar aquí todavía. Puedes crear una con el botón “Nueva solicitud”.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Título</th>
            <th className="px-4 py-3">Empresa</th>
            <th className="px-4 py-3">País</th>
            <th className="px-4 py-3">Categoría</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3 text-right">Monto</th>
            <th className="px-4 py-3">Fecha</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="px-4 py-3 font-medium text-slate-900">{r.title}</td>
              <td className="px-4 py-3">{r.company.name}</td>
              <td className="px-4 py-3">{r.country.name}</td>
              <td className="px-4 py-3">{CATEGORY_LABELS[r.category]}</td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusStyle[r.status]}`}>
                  {STATUS_LABELS[r.status]}
                </span>
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                {r.amount ? `${r.amount.toString()} ${r.currency ?? ""}` : "—"}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{r.createdAt.toLocaleDateString("es-VE")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
