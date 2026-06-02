import {
  MapPin,
  Navigation,
  Search,
  ClipboardList,
  User,
  Home,
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

const locations = [
  {
    id: 1,
    name: "ONG Esperança",
    address: "Rua das Flores, 123 - Centro",
    projects: 5,
    lat: 35,
    lng: 32,
  },
  {
    id: 2,
    name: "Projeto Verde",
    address: "Av. Paulista, 1000 - Bela Vista",
    projects: 3,
    lat: 52,
    lng: 58,
  },
  {
    id: 3,
    name: "Lar dos Animais",
    address: "Rua dos Pets, 456 - Perdizes",
    projects: 4,
    lat: 28,
    lng: 72,
  },
];

export function Map() {
  const [selectedLocation, setSelectedLocation] = useState<number | null>(1);

  const selected = locations.find(
    (item) => item.id === selectedLocation
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#22C55E] pb-24">

      <div className="px-6 pt-10 pb-6 text-white">
        <h1 className="text-4xl font-bold">
          Mapa
        </h1>

        <p className="text-white/80 mt-2">
          Encontre projetos sociais próximos
        </p>

        <div className="mt-5 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

          <input
            type="text"
            placeholder="Buscar organizações..."
            className="w-full bg-card rounded-2xl py-4 pl-12 pr-4 text-foreground shadow-xl outline-none border border-border"
          />
        </div>
      </div>

      <div className="bg-card rounded-t-[36px] min-h-[75vh] px-6 pt-6 pb-28">

        <div className="mb-5">
          <h2 className="text-2xl font-bold text-foreground">
            Oportunidades próximas
          </h2>

          <p className="text-muted-foreground">
            {locations.length} organizações encontradas
          </p>
        </div>

        <div className="relative h-[430px] rounded-3xl overflow-hidden shadow-xl border border-border bg-gradient-to-br from-blue-50 via-green-50 to-white dark:from-[#111827] dark:via-[#1E293B] dark:to-[#0F172A]">

          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:45px_45px]" />
          </div>

          <div className="absolute inset-0">
            <div className="absolute left-[8%] top-[18%] w-[85%] h-2 bg-blue-200/70 rounded-full rotate-12" />
            <div className="absolute left-[15%] top-[62%] w-[75%] h-2 bg-green-200/80 rounded-full -rotate-12" />
            <div className="absolute left-[45%] top-[5%] w-2 h-[90%] bg-slate-200/70 dark:bg-slate-600/50 rounded-full rotate-6" />
            <div className="absolute left-[10%] top-[42%] w-[80%] h-2 bg-slate-200/70 dark:bg-slate-600/50 rounded-full" />
          </div>

          {locations.map((location) => (
            <button
              key={location.id}
              onClick={() => setSelectedLocation(location.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110"
              style={{
                left: `${location.lng}%`,
                top: `${location.lat}%`,
              }}
            >
              <div className="relative flex flex-col items-center">

                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl ${
                    selectedLocation === location.id
                      ? "bg-[#1E3A8A]"
                      : "bg-[#22C55E]"
                  }`}
                >
                  <MapPin className="w-7 h-7 text-white fill-white/20" />
                </div>

                {selectedLocation === location.id && (
                  <div className="absolute top-14 bg-card rounded-2xl shadow-2xl p-4 w-64 z-20 border border-border">
                    <h3 className="font-bold text-foreground">
                      {location.name}
                    </h3>

                    <p className="text-sm text-muted-foreground mt-1">
                      {location.address}
                    </p>

                    <p className="text-sm text-green-600 font-semibold mt-2">
                      {location.projects} projetos ativos
                    </p>
                  </div>
                )}
              </div>
            </button>
          ))}

          <button className="absolute bottom-5 right-5 bg-[#1E3A8A] text-white p-4 rounded-full shadow-2xl hover:scale-105 transition">
            <Navigation className="w-6 h-6" />
          </button>
        </div>

        {selected && (
          <div className="mt-6 bg-card rounded-3xl p-5 border border-border shadow-lg">
            <h3 className="text-xl font-bold text-foreground">
              {selected.name}
            </h3>

            <p className="text-muted-foreground mt-1">
              {selected.address}
            </p>

            <div className="mt-4 flex gap-3">

              <button className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#22C55E] text-white font-semibold">
                Ver projetos
              </button>

              <button className="px-5 py-3 rounded-2xl bg-card border border-border text-foreground">
                Rotas
              </button>

            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border flex justify-around py-3 shadow-2xl">

        <Link
          to="/home"
          className="flex flex-col items-center text-muted-foreground"
        >
          <Home className="w-6 h-6" />
          <span className="text-xs mt-1">
            Home
          </span>
        </Link>

        <Link
          to="/map"
          className="flex flex-col items-center text-blue-600"
        >
          <MapPin className="w-6 h-6" />
          <span className="text-xs mt-1">
            Mapa
          </span>
        </Link>

        <Link
          to="/registrations"
          className="flex flex-col items-center text-muted-foreground"
        >
          <ClipboardList className="w-6 h-6" />
          <span className="text-xs mt-1">
            Inscrições
          </span>
        </Link>

        <Link
          to="/profile"
          className="flex flex-col items-center text-muted-foreground"
        >
          <User className="w-6 h-6" />
          <span className="text-xs mt-1">
            Perfil
          </span>
        </Link>
      </div>
    </div>
  );
}