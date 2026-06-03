import tournaments from "../../data/tournaments";

export default function TournamentsSection() {
  return (
    <section className="py-24 bg-slate-100">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Torneos Activos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {tournaments.map((tournament) => (

            <div
              key={tournament.id}
              className="
                bg-white
                rounded-2xl
                shadow-md
                overflow-hidden
                hover:shadow-xl
                transition
              "
            >

              <div className="h-48 bg-blue-600" />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-slate-800">
                  {tournament.title}
                </h3>

                <div className="mt-4">

                  <p className="text-slate-600">
                    Estado: {tournament.status}
                  </p>

                  <p className="text-slate-600 mt-2">
                    Equipos: {tournament.teams}
                  </p>

                </div>

                <div className="flex gap-3 mt-6">

                  <button
                    className="
                      bg-blue-600
                      text-white
                      px-4
                      py-2
                      rounded-lg
                      hover:bg-blue-700
                    "
                  >
                    Ver Torneo
                  </button>

                  <button
                    className="
                      border
                      border-blue-600
                      text-blue-600
                      px-4
                      py-2
                      rounded-lg
                    "
                  >
                    Inscribirse
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}