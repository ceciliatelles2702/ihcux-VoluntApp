import { ArrowLeft, Trophy, Award, Medal, Star } from "lucide-react";
import { useNavigate } from "react-router";

const achievements = [
  {
    id: 1,
    title: "Primeiro Voluntariado",
    description: "Complete sua primeira atividade voluntária",
    icon: "🥉",
    unlocked: true,
    date: "Janeiro 2026",
    color: "from-orange-400 to-orange-600",
  },
  {
    id: 2,
    title: "50 Horas de Impacto",
    description: "Alcance 50 horas de trabalho voluntário",
    icon: "🥈",
    unlocked: true,
    date: "Março 2026",
    color: "from-gray-300 to-gray-500",
  },
  {
    id: 3,
    title: "100 Horas de Impacto",
    description: "Alcance 100 horas de trabalho voluntário",
    icon: "🥇",
    unlocked: false,
    date: null,
    color: "from-yellow-300 to-yellow-600",
  },
  {
    id: 4,
    title: "10 Projetos Concluídos",
    description: "Participe de 10 projetos diferentes",
    icon: "🏅",
    unlocked: true,
    date: "Abril 2026",
    color: "from-blue-400 to-blue-600",
  },
  {
    id: 5,
    title: "Guardião da Natureza",
    description: "Participe de 5 projetos ambientais",
    icon: "🌱",
    unlocked: false,
    date: null,
    color: "from-green-400 to-green-600",
  },
  {
    id: 6,
    title: "Educador Social",
    description: "Participe de 5 projetos educacionais",
    icon: "📚",
    unlocked: false,
    date: null,
    color: "from-purple-400 to-purple-600",
  },
];

export function Achievements() {
  const navigate = useNavigate();
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="bg-gradient-to-br from-primary to-accent text-white px-6 pt-12 pb-8 rounded-b-[2rem]">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="bg-white/20 backdrop-blur-sm p-2 rounded-xl hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-bold">Conquistas</h1>
        </div>

        <div className="flex items-center justify-center gap-6">
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-2">
              <Trophy className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-4xl font-bold mb-1">{unlockedCount}</p>
            <p className="text-sm text-white/90">Desbloqueadas</p>
          </div>

          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-2">
              <Star className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-4xl font-bold mb-1">{achievements.length - unlockedCount}</p>
            <p className="text-sm text-white/90">Bloqueadas</p>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground mb-2">Suas Conquistas</h2>
          <p className="text-sm text-muted-foreground">
            Continue participando de projetos para desbloquear mais conquistas!
          </p>
        </div>

        <div className="space-y-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`bg-white rounded-2xl shadow-md overflow-hidden ${
                achievement.unlocked ? "opacity-100" : "opacity-60"
              }`}
            >
              <div className={`h-2 bg-gradient-to-r ${achievement.color}`} />

              <div className="p-5">
                <div className="flex items-start gap-4">
                  <div
                    className={`text-5xl ${
                      achievement.unlocked ? "grayscale-0" : "grayscale opacity-40"
                    }`}
                  >
                    {achievement.icon}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-foreground mb-1">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {achievement.description}
                    </p>

                    {achievement.unlocked ? (
                      <div className="flex items-center gap-2">
                        <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <Medal className="w-3 h-3" />
                          Desbloqueada
                        </div>
                        <span className="text-xs text-muted-foreground">{achievement.date}</span>
                      </div>
                    ) : (
                      <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        Bloqueada
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
