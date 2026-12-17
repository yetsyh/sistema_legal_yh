import ModuleHeader, { SampleNotice } from "@/components/ModuleHeader";
import { SAMPLE_ARCHIVE } from "@/lib/sampleData";

export default function ArchivoPage() {
  return (
    <div className="space-y-5">
      <ModuleHeader title="Archivo digital" description="Documentos del departamento legal organizados por carpeta." />
      <SampleNotice />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_ARCHIVE.map((f) => (
          <div key={f.folder} className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-2xl" aria-hidden>📁</p>
            <p className="mt-2 font-medium text-slate-900">{f.folder}</p>
            <p className="text-sm text-slate-600">{f.files} documentos</p>
          </div>
        ))}
      </div>
    </div>
  );
}
