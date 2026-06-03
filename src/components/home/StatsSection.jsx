import {
  FaUsers,
  FaTrophy,
  FaCalendarAlt,
  FaFutbol,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaFutbol />,
    number: "8",
    label: "Escuelas Deportivas",
  },
  {
    icon: <FaTrophy />,
    number: "12",
    label: "Torneos Activos",
  },
  {
    icon: <FaUsers />,
    number: "1500+",
    label: "Deportistas",
  },
  {
    icon: <FaCalendarAlt />,
    number: "100+",
    label: "Eventos al Año",
  },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              className="text-center bg-slate-50 rounded-xl p-8 shadow-sm hover:shadow-lg transition"
            >

              <div className="text-4xl text-blue-600 mb-4 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-slate-800">
                {item.number}
              </h3>

              <p className="mt-2 text-slate-600">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}