import MainLayout from "../../layouts/MainLayout";
import TournamentTabs from "../../components/tournaments/TournamentTabs";

export default function TournamentDetail() {
  return (
    <MainLayout>

      <section className="bg-blue-700 text-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold">
            Torneo Interbarrios 2026
          </h1>

          <p className="mt-4 text-xl">
            Competencia oficial municipal
          </p>

        </div>

      </section>

      <section className="py-16">

        <div className="max-w-7xl mx-auto px-6">

          <TournamentTabs />

        </div>

      </section>

    </MainLayout>
  );
}