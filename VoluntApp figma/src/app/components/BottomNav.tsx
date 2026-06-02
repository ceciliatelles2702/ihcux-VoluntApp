import { Home, MapPin, ClipboardList, User } from "lucide-react";
import { Link, useLocation } from "react-router";

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { path: "/home", icon: Home, label: "Home" },
    { path: "/map", icon: MapPin, label: "Mapa" },
    { path: "/registrations", icon: ClipboardList, label: "Inscrições" },
    { path: "/profile", icon: User, label: "Perfil" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border h-16 flex items-center justify-around px-4 shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={item.path}
            to={item.path}
            className="flex flex-col items-center justify-center gap-1 min-w-[60px] py-2 transition-colors"
          >
            <Icon
              className={`w-6 h-6 ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
              strokeWidth={isActive ? 2.5 : 2}
            />

            <span
              className={`text-xs ${
                isActive
                  ? "text-primary font-medium"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}