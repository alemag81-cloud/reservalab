"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

const campos = [
  { nome: "responsavel", rotulo: "Responsável", tipo: "text" },
  { nome: "finalidade", rotulo: "Finalidade", tipo: "text" },
  { nome: "data", rotulo: "Data", tipo: "date" },
  { nome: "hora_inicio", rotulo: "Início", tipo: "time" },
  { nome: "hora_fim", rotulo: "Fim", tipo: "time" },
];

const estiloInput =
  "mt-1 w-full rounded-lg border border-rose-300 bg-white px-3 py-2 focus:border-pink-500 focus:outline-none";

export default function ReservaForm({
  acao,
  laboratorios,
  valoresIniciais,
  textoBotao,
}) {
  const [estado, formAction, pendente] = useActionState(acao, null);
  const [valores, setValores] = useState(valoresIniciais ?? {});
  const erros = estado?.erros ?? {};

  function alterar(evento) {
    const { name, value } = evento.target;
    setValores((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function mensagem(nome) {
    if (!erros[nome]) return null;

    return (
      <p className="mt-1 text-sm text-red-600" role="alert">
        {[erros[nome]].flat().join(" ")}
      </p>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-xl border border-rose-200 bg-white p-6 shadow-sm"
    >
      {Object.keys(erros).length > 0 && (
        <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
          <strong>Não foi possível salvar a reserva.</strong>
          {Object.entries(erros).map(([campo, mensagens]) => (
            <p key={campo} className="mt-1 text-sm">
              {[mensagens].flat().join(" ")}
            </p>
          ))}
        </div>
      )}

      <div>
        <label htmlFor="laboratorio" className="block text-sm font-medium">
          Laboratório
        </label>

        <select
          id="laboratorio"
          name="laboratorio"
          value={valores.laboratorio ?? ""}
          onChange={alterar}
          className={estiloInput}
          required
        >
          <option value="">Selecione...</option>
          {laboratorios.map((lab) => (
            <option key={lab.id} value={lab.id}>
              {lab.nome}
            </option>
          ))}
        </select>

        {mensagem("laboratorio")}
      </div>

      {campos.map((campo) => (
        <div key={campo.nome}>
          <label htmlFor={campo.nome} className="block text-sm font-medium">
            {campo.rotulo}
          </label>

          <input
            id={campo.nome}
            name={campo.nome}
            type={campo.tipo}
            value={valores[campo.nome] ?? ""}
            onChange={alterar}
            className={estiloInput}
            required
          />

          {mensagem(campo.nome)}
        </div>
      ))}

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={pendente}
          className="rounded-lg bg-pink-700 px-5 py-2 font-medium text-white hover:bg-pink-800 disabled:opacity-50"
        >
          {pendente ? "Salvando..." : textoBotao}
        </button>

        <Link href="/" className="text-sm text-rose-600 hover:underline">
          Cancelar
        </Link>
      </div>
    </form>
  );
}

