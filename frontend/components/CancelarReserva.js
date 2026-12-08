"use client";

export default function CancelarReserva({ acao }) {
  return (
    <form
      action={acao}
      onSubmit={(evento) => {
        if (!window.confirm("Tem certeza que deseja cancelar esta reserva?")) {
          evento.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-lg bg-red-700 px-5 py-2 text-white hover:bg-red-800"
      >
        Cancelar reserva
      </button>
    </form>
  );
}

