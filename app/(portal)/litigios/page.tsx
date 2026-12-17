import CategoryModulePage from "@/components/CategoryModulePage";
import type { SearchParams } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default function LitigiosPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <CategoryModulePage
      title="Litigios"
      description="Casos judiciales, reclamos y asuntos sensibles."
      path="/litigios"
      categories={["LITIGIO"]}
      searchParams={searchParams}
    />
  );
}
