const programs = [
  {
    title: "Actividad Física",
    color: "bg-green-600",
    description:
      "Ciclopaseos, caminatas, hábitos saludables y actividad física para todos.",
  },
  {
    title: "Recreación",
    color: "bg-yellow-500",
    description:
      "Juegos tradicionales, integración comunitaria y recreación infantil.",
  },
  {
    title: "Deportes",
    color: "bg-blue-600",
    description:
      "Escuelas deportivas, torneos, entrenamientos y competencia.",
  },
];

export default function ProgramsSection() {
  return (
    <section className="py-24 bg-slate-100">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Programas Misionales
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">

          {programs.map((program, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg"
            >

              <div className={`${program.color} h-3`} />

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  {program.title}
                </h3>

                <p className="text-slate-600">
                  {program.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}