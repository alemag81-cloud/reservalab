import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold text-pink-900">
        Página não encontrada
      </h1>

      <p className="mt-2 text-rose-600">
        O laboratório ou a reserva que você procura não existe.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block font-medium text-pink-700 hover:underline"
      >
        Voltar para os laboratórios
      </Link>
    </div>
  );
}

