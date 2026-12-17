"use server";

import { RequestCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type FormState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"countryId" | "companyId" | "category" | "title" | "amount", string>>;
};

export async function createLegalRequest(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const countryId = String(formData.get("countryId") ?? "");
  const companyId = String(formData.get("companyId") ?? "");
  const category = String(formData.get("category") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const amountRaw = String(formData.get("amount") ?? "").trim().replace(",", ".");

  const errors: FormState["errors"] = {};
  if (!countryId) errors.countryId = "Selecciona un país.";
  if (!companyId) errors.companyId = "Selecciona una empresa.";
  if (!Object.values(RequestCategory).includes(category as RequestCategory))
    errors.category = "Selecciona una categoría.";
  if (title.length < 3) errors.title = "El título debe tener al menos 3 caracteres.";
  if (amountRaw && !/^\d+(\.\d{1,2})?$/.test(amountRaw))
    errors.amount = "Monto inválido (usa hasta 2 decimales).";

  if (Object.keys(errors).length) return { ok: false, message: "Revisa los campos.", errors };

  // La empresa debe pertenecer al país elegido (no confiar solo en el frontend)
  const company = await prisma.company.findFirst({
    where: { id: companyId, countryId },
    include: { country: true },
  });
  if (!company) {
    return {
      ok: false,
      message: "Revisa los campos.",
      errors: { companyId: "La empresa no pertenece al país seleccionado." },
    };
  }

  await prisma.legalRequest.create({
    data: {
      title,
      category: category as RequestCategory,
      amount: amountRaw || null, // Prisma acepta string para Decimal
      currency: amountRaw ? company.country.currency : null,
      countryId,
      companyId,
    },
  });

  return { ok: true, message: `Solicitud registrada para ${company.name}.` };
}
