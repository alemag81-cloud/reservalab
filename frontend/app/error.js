"use client";

export default function Erro({ reset, retry }) {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold text-red-700">
        Algo deu errado
      </h1>

      <p className="mt-2 text-rose-600">
        Nao foi possivel acessar o sistema.
        Verifique se a API esta funcionando.
      </p>

      <button
        onClick={() => (retry ?? reset)()}
        className="mt-6 rounded-lg bg-pink-700 px-5 py-2 text-white hover:bg-pink-800"
      >
        Tentar novamente
      </button>
    </div>
  );
}

