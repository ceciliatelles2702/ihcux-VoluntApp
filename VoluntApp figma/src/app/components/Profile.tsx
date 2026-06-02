import {
  Heart,
  Clock,
  Star,
  Settings,
  LogOut,
  Award,
  User as UserIcon,
  Home,
  MapPin,
  ClipboardList,
} from "lucide-react";
import { Link, useNavigate } from "react-router";

export function Profile() {
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName") || "Cecília Telles";
  const userEmail = localStorage.getItem("userEmail") || "cecilia@email.com";

  const stats = [
    {
      icon: Heart,
      label: "Projetos",
      value: 12,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      icon: Clock,
      label: "Horas",
      value: 85,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      icon: Star,
      label: "Avaliação",
      value: "4.9",
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
  ];

  function handleLogout() {
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#22C55E] pb-24">

      <div className="px-6 pt-10 pb-16 text-white">
        <h1 className="text-4xl font-bold">Perfil</h1>

        <p className="text-white/80 mt-2">
          Acompanhe seu impacto voluntário
        </p>
      </div>

      <div className="bg-card rounded-t-[36px] min-h-[75vh] px-6 pt-7 pb-28">

        <div className="bg-card rounded-3xl shadow-xl border border-border p-6 -mt-20 text-center mb-7">
          <div className="relative w-28 h-28 mx-auto mb-4">

            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#22C55E] flex items-center justify-center shadow-xl">
              <UserIcon className="w-14 h-14 text-white" />
            </div>

            <button className="absolute bottom-0 right-0 bg-green-500 text-white p-2 rounded-full shadow-lg">
              <Settings className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-2xl font-bold text-foreground">
            {userName}
          </h2>

          <p className="text-muted-foreground mt-1">
            {userEmail}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-7">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-card rounded-3xl shadow-lg border border-border p-4 text-center"
              >
                <div
                  className={`${stat.bg} w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3`}
                >
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>

                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>

                <p className="text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">

          <Link
            to="/achievements"
            className="flex items-center justify-between bg-card rounded-3xl shadow-lg border border-border p-5 hover:scale-[1.01] transition"
          >
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-2xl">
                <Award className="w-6 h-6 text-green-600" />
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  Conquistas
                </h3>

                <p className="text-sm text-muted-foreground">
                  Veja suas medalhas e progresso
                </p>
              </div>
            </div>

            <span className="text-muted-foreground">›</span>
          </Link>

          <Link
            to="/settings"
            className="w-full flex items-center justify-between bg-card rounded-3xl shadow-lg border border-border p-5 hover:scale-[1.01] transition"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-2xl">
                <Settings className="w-6 h-6 text-blue-600" />
              </div>

              <div className="text-left">
                <h3 className="font-bold text-foreground">
                  Configurações
                </h3>

                <p className="text-sm text-muted-foreground">
                  Edite suas preferências
                </p>
              </div>
            </div>

            <span className="text-muted-foreground">›</span>
          </Link>
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-7 bg-red-50 text-red-600 py-4 rounded-3xl font-semibold flex items-center justify-center gap-3 hover:bg-red-100 transition"
        >
          <LogOut className="w-5 h-5" />
          Sair
        </button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border flex justify-around py-3 shadow-2xl">

        <Link
          to="/home"
          className="flex flex-col items-center text-muted-foreground"
        >
          <Home className="w-6 h-6" />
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
          className="flex flex-col items-center text-blue-600"
        >
          <UserIcon className="w-6 h-6" />
          <span className="text-xs mt-1">Perfil</span>
        </Link>
      </div>
    </div>
  );
}