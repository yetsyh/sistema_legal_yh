import Link from "next/link";

type Props = {
  title: string;
  description: string;
  showNewButton?: boolean;
};

export default function ModuleHeader({ title, description, showNewButton }: Props) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>
      {showNewButton && (
        <Link href="/solicitudes/nueva" className="rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
          + Nueva solicitud
        </Link>
      )}
    </div>
  );
}

export function SampleNotice() {
  return (
    <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
      Datos de ejemplo: esta sección todavía no usa información real. Se conectará más adelante.
    </p>
  );
}
