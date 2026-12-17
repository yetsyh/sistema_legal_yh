import CategoryModulePage from "@/components/CategoryModulePage";
import type { SearchParams } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default function ContratosPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <CategoryModulePage
      title="Contratos"
      description="Revisión, elaboración y seguimiento de contratos laborales y comerciales."
      path="/contratos"
      categories={["CONTRATO_LABORAL", "CONTRATO_COMERCIAL"]}
      searchParams={searchParams}
    />
  );
}
