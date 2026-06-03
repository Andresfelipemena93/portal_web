import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? "bg-white shadow-lg"
            : "bg-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-24">

          <Link to="/" className="flex items-center gap-4">

            <img
              src="/logo-inder.png"
              alt="INDER"
              className="h-14"
            />

            <div>

              <h2
                className={`
                  text-2xl
                  font-bold
                  ${
                    scrolled
                      ? "text-slate-800"
                      : "text-white"
                  }
                `}
              >
                INDER
              </h2>

              <p
                className={
                  scrolled
                    ? "text-slate-500"
                    : "text-white/80"
                }
              >
                Santa Fe de Antioquia
              </p>

            </div>

          </Link>

          <nav className="hidden lg:flex items-center gap-8">

            {[
              "Inicio",
              "Escuelas",
              "Eventos",
              "Torneos",
              "Noticias",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className={`
                  font-medium
                  transition
                  hover:text-blue-500
                  ${
                    scrolled
                      ? "text-slate-700"
                      : "text-white"
                  }
                `}
              >
                {item}
              </a>
            ))}

            <button
              className="
                bg-blue-600
                text-white
                px-5
                py-3
                rounded-xl
                hover:bg-blue-700
                transition
              "
            >
              Inscripciones
            </button>

          </nav>

          <button
            className={`
              lg:hidden
              ${
                scrolled
                  ? "text-slate-800"
                  : "text-white"
              }
            `}
          >
            <FaBars size={24} />
          </button>

        </div>

      </div>
    </header>
  );
}