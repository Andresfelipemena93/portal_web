import { useState } from "react";

export default function TournamentTabs() {

  const [activeTab, setActiveTab] = useState("info");

  return (
    <div>

      <div className="flex flex-wrap gap-3 border-b pb-4">

        <button
          onClick={() => setActiveTab("info")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "info"
              ? "bg-blue-600 text-white"
              : "bg-slate-100"
          }`}
        >
          Información
        </button>

        <button
          onClick={() => setActiveTab("teams")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "teams"
              ? "bg-blue-600 text-white"
              : "bg-slate-100"
          }`}
        >
          Equipos
        </button>

        <button
          onClick={() => setActiveTab("fixtures")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "fixtures"
              ? "bg-blue-600 text-white"
              : "bg-slate-100"
          }`}
        >
          Programación
        </button>

        <button
          onClick={() => setActiveTab("results")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "results"
              ? "bg-blue-600 text-white"
              : "bg-slate-100"
          }`}
        >
          Resultados
        </button>

        <button
          onClick={() => setActiveTab("table")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "table"
              ? "bg-blue-600 text-white"
              : "bg-slate-100"
          }`}
        >
          Tabla
        </button>

      </div>

      <div className="mt-8">

        {activeTab === "info" && (
          <div>Información del torneo</div>
        )}

        {activeTab === "teams" && (
          <div>Equipos participantes</div>
        )}

        {activeTab === "fixtures" && (
          <div>Programación</div>
        )}

        {activeTab === "results" && (
          <div>Resultados</div>
        )}

        {activeTab === "table" && (
          <div>Tabla de posiciones</div>
        )}

      </div>

    </div>
  );
}