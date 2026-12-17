import Sidebar from "@/components/Sidebar";

// Marco común de todas las pantallas: menú a la izquierda, contenido a la derecha.
export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-4 py-8 md:px-10">{children}</main>
    </div>
  );
}
