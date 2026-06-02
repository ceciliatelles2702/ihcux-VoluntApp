import { useState } from "react";
import {
  Bell,
  Shield,
  ChevronRight,
  Moon,
} from "lucide-react";
import { BottomNav } from "./BottomNav";

export function SettingsPage() {
  const [darkMode, setDarkMode] = useState(
    document.documentElement.classList.contains("dark")
  );

  const [notifications, setNotifications] = useState(true);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  function toggleDarkMode() {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#22C55E] pb-28">

      <div className="px-6 pt-10 pb-16 text-white">
        <h1 className="text-4xl font-bold">
          Configurações
        </h1>

        <p className="text-white/80 mt-2">
          Personalize sua experiência
        </p>
      </div>

      <div className="bg-card rounded-t-[36px] min-h-[75vh] px-6 pt-7 pb-10">

        <div className="space-y-5">

          <button
            onClick={() => setNotifications(!notifications)}
            className="w-full flex items-center justify-between bg-card rounded-3xl shadow-lg border border-border p-5"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-2xl">
                <Bell className="w-6 h-6 text-blue-600" />
              </div>

              <div className="text-left">
                <h3 className="font-bold text-foreground text-xl">
                  Notificações
                </h3>

                <p className="text-muted-foreground">
                  {notifications ? "Ativadas" : "Desativadas"}
                </p>
              </div>
            </div>

            <div
              className={`w-14 h-8 rounded-full transition ${
                notifications ? "bg-green-500" : "bg-slate-400"
              }`}
            >
              <div
                className={`w-7 h-7 bg-white rounded-full mt-0.5 transition ${
                  notifications ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </div>
          </button>

          <button
            onClick={toggleDarkMode}
            className="w-full flex items-center justify-between bg-card rounded-3xl shadow-lg border border-border p-5"
          >
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-4 rounded-2xl">
                <Moon className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="text-left">
                <h3 className="font-bold text-foreground text-xl">
                  Tema Escuro
                </h3>

                <p className="text-muted-foreground">
                  {darkMode ? "Ativado" : "Desativado"}
                </p>
              </div>
            </div>

            <div
              className={`w-14 h-8 rounded-full transition ${
                darkMode ? "bg-green-500" : "bg-slate-400"
              }`}
            >
              <div
                className={`w-7 h-7 bg-white rounded-full mt-0.5 transition ${
                  darkMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </div>
          </button>

          <button
            onClick={() => setPrivacyOpen(!privacyOpen)}
            className="w-full flex items-center justify-between bg-card rounded-3xl shadow-lg border border-border p-5"
          >
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-4 rounded-2xl">
                <Shield className="w-6 h-6 text-green-600" />
              </div>

              <div className="text-left">
                <h3 className="font-bold text-foreground text-xl">
                  Privacidade
                </h3>

                <p className="text-muted-foreground">
                  Segurança da conta
                </p>
              </div>
            </div>

            <ChevronRight
              className={`w-6 h-6 text-muted-foreground transition ${
                privacyOpen ? "rotate-90" : ""
              }`}
            />
          </button>

          {privacyOpen && (
            <div className="bg-card rounded-3xl border border-border p-5 shadow-lg">
              <h3 className="font-bold text-foreground mb-2">
                Política de Privacidade
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                Seus dados são usados apenas para personalizar sua experiência
                no VoluntApp e facilitar sua participação em ações voluntárias.
              </p>
            </div>
          )}

        </div>
      </div>

      <BottomNav />
    </div>
  );
}