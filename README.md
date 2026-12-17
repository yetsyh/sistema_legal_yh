# Portal Legal Corporativo — Paso 2 (menú lateral)

Paso 1: base de datos (País → Empresa → Solicitud), seed y formulario.
Paso 2: menú lateral con 8 módulos. La base de datos NO cambió.

## Puesta en marcha

```bash
npm install
cp .env.example .env          # ajusta DATABASE_URL a tu PostgreSQL
npx prisma migrate dev --name init
npm run db:seed               # 3 países, 6 empresas
npm run dev                   # http://localhost:3000
```

Si ya habías hecho el Paso 1, vuelve a correr `npm run db:seed` para agregar la segunda empresa de Costa Rica (no duplica nada).

## Qué muestra cada módulo

| Módulo | Qué muestra |
|---|---|
| Inicio | Resumen con totales y filtro por país/empresa |
| Solicitudes | Tareas pendientes y en proceso |
| Contratos | Solicitudes de categoría contrato laboral o comercial |
| Permisología | Solicitudes de categoría permisología |
| Litigios | Solicitudes de categoría caso judicial |
| Vencimientos y Alertas | Datos de ejemplo (`lib/sampleData.ts`) |
| Consultas externas | Datos de ejemplo |
| Archivo digital | Datos de ejemplo |

## Dónde cambiar cosas

- Nombres del menú: `lib/nav.ts`
- Empresas de ejemplo: `prisma/seed.ts`
- Datos de ejemplo de los últimos 3 módulos: `lib/sampleData.ts`
- Una carpeta por módulo en `app/(portal)/`
