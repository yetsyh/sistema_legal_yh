import CategoryModulePage from "@/components/CategoryModulePage";
import type { SearchParams } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default function PermisologiaPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <CategoryModulePage
      title="Permisología"
      description="Permisos, trámites y temas societarios de las empresas del grupo."
      path="/permisologia"
      categories={["PERMISOLOGIA"]}
      searchParams={searchParams}
    />
  );
}
