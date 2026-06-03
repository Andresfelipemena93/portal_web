import sports from "../../data/sports";

export default function SportsSection() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
            Escuelas Deportivas
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Conoce nuestras disciplinas deportivas y haz parte de los
            procesos de formación que impulsan el talento de niños,
            jóvenes y adultos en Santa Fe de Antioquia.
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {sports.map((sport) => (

            <div
              key={sport.id}
              className="
                bg-white
                rounded-2xl
                p-8
                shadow-md
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                cursor-pointer
                text-center
              "
            >

              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">

                <span className="text-2xl">
  {sport.icon}
</span>

              </div>

              <h3 className="text-xl font-bold text-slate-800">
                {sport.name}
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                Escuela Deportiva
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}