import { Search, MapPin, ClipboardList, User } from "lucide-react";
import { Link } from "react-router";

export function Home() {
  const userName = localStorage.getItem("userName") || "Cecília";

  const activities = [
    {
      id: 1,
      title: "Ação Solidária Escolar",
      place: "Belo Horizonte",
      image:
        "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Campanha do Agasalho",
      place: "Contagem",
      image:
        "https://www.jornalbomdia.com.br/tb_noticias/57657/agasalhos.jpg",
    },
    {
      id: 3,
      title: "Mutirão Verde",
      place: "Betim",
      image:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#22C55E]">
      <div className="px-6 pt-10 pb-8 text-white">
        <h1 className="text-4xl font-bold">
          Olá, {userName} 👋
        </h1>

        <p className="text-white/80 mt-2 text-lg">
          Encontre oportunidades perto de você
        </p>

        <div className="mt-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />

          <input
            type="text"
            placeholder="Buscar oportunidades..."
            className="w-full bg-card rounded-2xl py-4 pl-12 pr-4 text-foreground shadow-xl outline-none border border-border"
          />
        </div>
      </div>

      <div className="bg-card rounded-t-[36px] min-h-[70vh] px-6 pt-7 pb-28">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          <div className="bg-secondary px-5 py-3 rounded-2xl whitespace-nowrap font-medium text-foreground">
            📚 Educação
          </div>

          <div className="bg-secondary px-5 py-3 rounded-2xl whitespace-nowrap font-medium text-foreground">
            🌳 Meio Ambiente
          </div>

          <div className="bg-secondary px-5 py-3 rounded-2xl whitespace-nowrap font-medium text-foreground">
            ❤️ Saúde
          </div>

          <div className="bg-secondary px-5 py-3 rounded-2xl whitespace-nowrap font-medium text-foreground">
            🐶 Animais
          </div>
        </div>

        <h2 className="text-3xl font-bold text-foreground mt-8 mb-5">
          Oportunidades
        </h2>

        <div className="space-y-5">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-card rounded-3xl overflow-hidden shadow-xl border border-border hover:scale-[1.01] transition"
            >
              <img
                src={activity.image}
                alt={activity.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold text-foreground">
                  {activity.title}
                </h3>

                <div className="flex items-center gap-2 text-muted-foreground mt-2">
                  <MapPin className="w-4 h-4" />
                  {activity.place}
                </div>

                <Link
                  to={`/activity/${activity.id}`}
                  className="block text-center w-full mt-5 py-3 rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#22C55E] text-white font-semibold shadow-lg hover:scale-[1.02] transition"
                >
                  Participar
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border flex justify-around py-3 shadow-2xl">
        <Link
          to="/home"
          className="flex flex-col items-center text-blue-600"
        >
          <Search className="w-6 h-6" />
          <span className="text-xs mt-1">Home</span>
        </Link>

        <Link
          to="/map"
          className="flex flex-col items-center text-muted-foreground"
        >
          <MapPin className="w-6 h-6" />
          <span className="text-xs mt-1">Mapa</span>
        </Link>

        <Link
          to="/registrations"
          className="flex flex-col items-center text-muted-foreground"
        >
          <ClipboardList className="w-6 h-6" />
          <span className="text-xs mt-1">Inscrições</span>
        </Link>

        <Link
          to="/profile"
          className="flex flex-col items-center text-muted-foreground"
        >
          <User className="w-6 h-6" />
          <span className="text-xs mt-1">Perfil</span>
        </Link>
      </div>
    </div>
  );
}