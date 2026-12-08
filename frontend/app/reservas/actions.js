"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:8000/api";

function lerFormulario(formData) {
  return {
    laboratorio: formData.get("laboratorio"),
    responsavel: formData.get("responsavel"),
    finalidade: formData.get("finalidade"),
    data: formData.get("data"),
    hora_inicio: formData.get("hora_inicio"),
    hora_fim: formData.get("hora_fim"),
  };
}

async function salvarReserva(caminho, metodo, dados) {
  try {
    const resposta = await fetch(`${API_URL}${caminho}`, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      const erros = await resposta.json().catch(() => ({
        non_field_errors: ["Nao foi possivel salvar a reserva."]
      }));

      return { erros, valores: dados };
    }

    return null;
  } catch {
    return {
      erros: {
        non_field_errors: ["Erro de comunicacao com o servidor."]
      },
      valores: dados,
    };
  }
}

export async function criarReserva(estadoAnterior, formData) {
  const dados = lerFormulario(formData);
  const erro = await salvarReserva("/reservas/", "POST", dados);

  if (erro) return erro;

  revalidatePath("/", "layout");
  redirect(`/laboratorios/${dados.laboratorio}`);
}

export async function editarReserva(id, estadoAnterior, formData) {
  const dados = lerFormulario(formData);
  const erro = await salvarReserva(`/reservas/${id}/`, "PUT", dados);

  if (erro) return erro;

  revalidatePath("/", "layout");
  redirect(`/laboratorios/${dados.laboratorio}`);
}

export async function cancelarReserva(id, laboratorio) {
  const resposta = await fetch(`${API_URL}/reservas/${id}/`, {
    method: "DELETE",
  });

  if (!resposta.ok) {
    throw new Error("Nao foi possivel cancelar a reserva.");
  }

  revalidatePath("/", "layout");
  redirect(`/laboratorios/${laboratorio}`);
}

