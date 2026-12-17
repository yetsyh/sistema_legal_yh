// Lista del menú lateral. Para agregar o renombrar un módulo, edita solo este archivo
// (y crea la página correspondiente en app/(portal)/<ruta>/page.tsx).
export const NAV_ITEMS = [
  { href: "/inicio", label: "Inicio", hint: "Resumen general", icon: "🏠" },
  { href: "/solicitudes", label: "Solicitudes", hint: "Todas las tareas y pendientes", icon: "📋" },
  { href: "/contratos", label: "Contratos", hint: "Revisión, elaboración y seguimiento", icon: "📄" },
  { href: "/permisologia", label: "Permisología", hint: "Permisos, trámites y temas societarios", icon: "🏛️" },
  { href: "/litigios", label: "Litigios", hint: "Casos sensibles o reclamos", icon: "⚖️" },
  { href: "/vencimientos", label: "Vencimientos y Alertas", hint: "Fechas límite y renovaciones", icon: "⏰" },
  { href: "/consultas", label: "Consultas externas", hint: "Asesores y abogados externos", icon: "💬" },
  { href: "/archivo", label: "Archivo digital", hint: "Documentos organizados", icon: "🗂️" },
] as const;
