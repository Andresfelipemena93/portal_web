import events from "../../data/events";

export default function EventsSection() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between mb-12">

          <div>

            <h2 className="text-4xl font-bold text-slate-800">
              Próximos Eventos
            </h2>

            <p className="mt-2 text-slate-600">
              Participa en nuestras actividades deportivas,
              recreativas y de actividad física.
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {events.map((event) => (

            <div
              key={event.id}
              className="
                bg-white
                border
                border-slate-200
                rounded-2xl
                overflow-hidden
                shadow-sm
                hover:shadow-lg
                transition
              "
            >

              <div className="h-48 bg-slate-200" />

              <div className="p-6">

                <h3 className="text-xl font-bold text-slate-800">
                  {event.title}
                </h3>

                <p className="mt-3 text-slate-500">
                  📅 {event.date}
                </p>

                <p className="mt-2 text-slate-500">
                  📍 {event.location}
                </p>

                <button
                  className="
                    mt-5
                    bg-blue-600
                    text-white
                    px-5
                    py-2
                    rounded-lg
                    hover:bg-blue-700
                  "
                >
                  Ver evento
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}