import Link from "next/link";
import { listarLaboratorios } from "@/lib/api";

export default async function Home() {
  const laboratorios = await listarLaboratorios();

  return (
    <section>
      <h1 className="text-2xl font-bold text-pink-900">
        Laboratórios
      </h1>
      <p className="mt-1 text-rose-600">
        Escolha um laboratório para ver a agenda e reservar.
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {laboratorios.map((lab) => (
          <li key={lab.id}>
            <Link
              href={`/laboratorios/${lab.id}`}
              className="block rounded-xl border border-rose-200 bg-white p-5 shadow-sm transition hover:border-pink-400 hover:shadow-md"
            >
              <h2 className="font-semibold text-rose-900">
                {lab.nome}
              </h2>
              <p className="mt-2 text-sm text-rose-500">
                Bloco {lab.bloco} - {lab.capacidade} lugares
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-pink-700">
                Ver agenda
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

