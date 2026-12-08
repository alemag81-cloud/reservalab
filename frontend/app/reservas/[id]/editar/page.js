import { notFound } from "next/navigation";
import Link from "next/link";
import ReservaForm from "@/components/ReservaForm";
import CancelarReserva from "@/components/CancelarReserva";
import { buscarReserva, listarLaboratorios } from "@/lib/api";
import { editarReserva, cancelarReserva } from "@/app/reservas/actions";

export default async function EditarReservaPage({ params }) {
  const { id } = await params;

  const [reserva, laboratorios] = await Promise.all([
    buscarReserva(id),
    listarLaboratorios(),
  ]);

  if (!reserva) notFound();

  const valores = {
    ...reserva,
    hora_inicio: reserva.hora_inicio?.slice(0, 5),
    hora_fim: reserva.hora_fim?.slice(0, 5),
  };

  const acao = editarReserva.bind(null, id);
  const cancelar = cancelarReserva.bind(null, id, reserva.laboratorio);

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <Link
        href={`/laboratorios/${reserva.laboratorio}`}
        className="text-pink-700 hover:underline"
      >
        Voltar para a agenda
      </Link>

      <h1 className="text-2xl font-bold text-pink-900">
        Editar reserva
      </h1>

      <ReservaForm
        acao={acao}
        laboratorios={laboratorios}
        valoresIniciais={valores}
        textoBotao="Salvar alterações"
      />

      <CancelarReserva acao={cancelar} />
    </section>
  );
}

