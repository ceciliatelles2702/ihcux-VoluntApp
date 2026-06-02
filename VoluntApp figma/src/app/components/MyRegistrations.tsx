import {
  Calendar,
  MapPin,
  Clock,
  Home,
  ClipboardList,
  User,
} from "lucide-react";
import { Link } from "react-router";

const statusConfig = {
  confirmed: {
    label: "Confirmado",
    color: "text-green-600",
    bg: "bg-green-100",
  },
};

export function MyRegistrations() {
  const registrations = JSON.parse(
    localStorage.getItem("registrations") || "[]"
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#22C55E] pb-24">
      <div className="px-6 pt-10 pb-8 text-white">
        <h1 className="text-4xl font-bold">
          Minhas Inscrições
        </h1>

        <p className="text-white/80 mt-2">
          Acompanhe suas atividades voluntárias
        </p>
      </div>

      <div className="bg-card rounded-t-[36px] min-h-[75vh] px-6 pt-7 pb-28">
        <div className="bg-card rounded-3xl shadow-xl border border-border p-5 -mt-14 mb-7">
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">
              {registrations.length}
            </p>

            <p className="text-sm text-muted-foreground">
              Total de inscrições
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-5">
          Atividades
        </h2>

        <div className="space-y-5">
          {registrations.length === 0 && (
            <div className="bg-card rounded-3xl border border-border p-6 text-center shadow-lg">
              <p className="text-muted-foreground">
                Você ainda não se inscreveu em nenhuma atividade.
              </p>

              <Link
                to="/home"
                className="inline-block mt-5 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#22C55E] text-white font-semibold"
              >
                Ver oportunidades
              </Link>
            </div>
          )}

          {registrations.map((registration: any) => {
            const status =
              statusConfig[
                registration.status as keyof typeof statusConfig
              ];

            return (
              <Link
                key={registration.id}
                to={`/activity/${registration.id}`}
                className="block bg-card rounded-3xl shadow-xl border border-border p-5 hover:scale-[1.01] transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {registration.title}
                    </h3>

                    <p className="text-muted-foreground mt-1">
                      {registration.organization}
                    </p>
                  </div>

                  <span
                    className={`${status.bg} ${status.color} px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap`}
                  >
                    {status.label}
                  </span>
                </div>

                <div className="mt-5 space-y-3 text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span>{registration.date}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span>{registration.time}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span>{registration.location}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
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
          className="flex flex-col items-center text-blue-600"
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