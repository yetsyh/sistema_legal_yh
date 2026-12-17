import CategoryModulePage from "@/components/CategoryModulePage";
import type { SearchParams } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default function SolicitudesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <CategoryModulePage
      title="Solicitudes"
      description="Todas las tareas registradas. Aquí ves lo que sigue pendiente o en proceso."
      path="/solicitudes"
      onlyOpen
      searchParams={searchParams}
    />
  );
}
