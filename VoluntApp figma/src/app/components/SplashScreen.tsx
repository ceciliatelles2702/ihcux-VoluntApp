import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Heart } from "lucide-react";
import { Logo } from "./Logo";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-primary via-primary to-accent p-8">
      <div className="flex items-center justify-center mb-8 relative">
        <div className="absolute animate-pulse">
          <Heart className="w-32 h-32 text-white fill-white opacity-20" />
        </div>
        <div className="relative z-10 bg-white rounded-3xl p-6 shadow-2xl">
          <Logo size="xl" />
        </div>
      </div>

      <p className="text-white/90 text-center text-lg max-w-md leading-relaxed">
        Conectando pessoas a causas que transformam vidas
      </p>
    </div>
  );
}
