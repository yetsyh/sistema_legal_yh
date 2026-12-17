"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { CATEGORY_LABELS } from "@/lib/categories";
import { createLegalRequest, type FormState } from "./actions";

type CountryOption = {
  id: string;
  name: string;
  currency: string;
  companies: { id: string; name: string }[];
};

const initialState: FormState = { ok: false, message: "" };

const inputClass =
  "mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 " +
  "focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-100";

export default function LegalRequestForm({ countries }: { countries: CountryOption[] }) {
  const [state, formAction, pending] = useActionState(createLegalRequest, initialState);
  const [countryId, setCountryId] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const country = countries.find((c) => c.id === countryId);
  const companies = country?.companies ?? [];

  // Limpia el formulario tras un registro exitoso
  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset();
      setCountryId("");
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="mt-8 space-y-5">
      {/* País */}
      <div>
        <label htmlFor="countryId" className="block text-sm font-medium text-slate-700">
          País
        </label>
        <select
          id="countryId"
          name="countryId"
          value={countryId}
          onChange={(e) => setCountryId(e.target.value)}
          className={inputClass}
          required
        >
          <option value="">Selecciona…</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <FieldError msg={state.errors?.countryId} />
      </div>

      {/* Empresa (depende del país) */}
      <div>
        <label htmlFor="companyId" className="block text-sm font-medium text-slate-700">
          Empresa
        </label>
        <select
          id="companyId"
          name="companyId"
          key={countryId} // al cambiar de país se reinicia la selección
          defaultValue=""
          disabled={!country}
          className={inputClass}
          required
        >
          <option value="">{country ? "Selecciona…" : "Primero elige un país"}</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <FieldError msg={state.errors?.companyId} />
      </div>

      {/* Categoría */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-slate-700">
          Categoría
        </label>
        <select id="category" name="category" defaultValue="" className={inputClass} required>
          <option value="">Selecciona…</option>
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <FieldError msg={state.errors?.category} />
      </div>

      {/* Título */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-slate-700">
          Título
        </label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Ej.: Renovación de contrato de arrendamiento"
          className={inputClass}
          required
          minLength={3}
          maxLength={200}
        />
        <FieldError msg={state.errors?.title} />
      </div>

      {/* Monto */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-slate-700">
          Monto <span className="font-normal text-slate-500">(opcional)</span>
        </label>
        <div className="relative">
          <input
            id="amount"
            name="amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0.00"
            className={`${inputClass} pr-14`}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 mt-1 flex items-center text-sm text-slate-500">
            {country?.currency ?? ""}
          </span>
        </div>
        <FieldError msg={state.errors?.amount} />
      </div>

      {state.message && (
        <p
          role="status"
          className={`rounded-md px-3 py-2 text-sm ${
            state.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {pending ? "Guardando…" : "Registrar solicitud"}
      </button>
    </form>
  );
}

function FieldError({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1 text-xs text-red-700">{msg}</p> : null;
}
