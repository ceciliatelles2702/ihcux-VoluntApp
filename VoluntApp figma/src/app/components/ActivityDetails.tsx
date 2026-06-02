import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Clock,
  Users,
  Heart,
  Bookmark,
} from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";
import { useState } from "react";

const activityData = {
  1: {
    title: "Ação Solidária Escolar",
    organization: "Instituto Educar",
    location: "Belo Horizonte, MG",
    date: "15 de Junho, 2026",
    time: "14:00",
    spots: 15,
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200&auto=format&fit=crop",
    description:
      "Participe de atividades educativas e sociais para apoiar crianças da comunidade.",
  },

  2: {
    title: "Campanha do Agasalho",
    organization: "ONG Aconchego",
    location: "Centro Comunitário",
    date: "10 de Maio, 2026",
    time: "09:00",
    spots: 10,
    image:
      "https://images.unsplash.com/photo-1593113598332-cd59a93f7d9d?q=80&w=1200&auto=format&fit=crop",
    description:
      "Ajude na arrecadação e distribuição de roupas para famílias em vulnerabilidade.",
  },

  3: {
    title: "Mutirão Verde",
    organization: "Projeto Verde Vida",
    location: "Parque Municipal",
    date: "25 de Junho, 2026",
    time: "08:00",
    spots: 20,
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop",
    description:
      "Mutirão de limpeza e plantio para cuidar do meio ambiente.",
  },
};

export function ActivityDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [saved, setSaved] = useState(false);
  const [notification, setNotification] = useState(false);

  const activity =
    activityData[id as keyof typeof activityData];

  if (!activity) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        Atividade não encontrada
      </div>
    );
  }

  function handleParticipate() {
    const newRegistration = {
      id: Number(id),
      title: activity.title,
      organization: activity.organization,
      date: activity.date,
      time: activity.time,
      location: activity.location,
      status: "confirmed",
    };

    const existing = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    const alreadyExists = existing.find(
      (item: any) => item.id === newRegistration.id
    );

    if (!alreadyExists) {
      existing.push(newRegistration);

      localStorage.setItem(
        "registrations",
        JSON.stringify(existing)
      );
    }

    setNotification(true);

    setTimeout(() => {
      navigate("/registrations");
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-background pb-10">

      {notification && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl font-semibold">
          Inscrição realizada com sucesso!
        </div>
      )}

      <div className="relative">
        <ImageWithFallback
          src={activity.image}
          alt={activity.title}
          className="w-full h-64 object-cover"
        />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-card/90 p-3 rounded-full shadow-lg"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>

        <button
          onClick={() => setSaved(!saved)}
          className="absolute top-4 right-4 bg-card/90 p-3 rounded-full shadow-lg"
        >
          <Bookmark
            className={`w-6 h-6 ${
              saved
                ? "fill-primary text-primary"
                : "text-foreground"
            }`}
          />
        </button>
      </div>

      <div className="px-6 -mt-6">
        <div className="bg-card rounded-3xl shadow-xl border border-border p-6">

          <h1 className="text-3xl font-bold text-foreground mb-2">
            {activity.title}
          </h1>

          <div className="flex items-center gap-2 text-muted-foreground mb-6">
            <Heart className="w-5 h-5" />
            {activity.organization}
          </div>

          <div className="space-y-5 mb-7">

            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-primary mt-1" />
              <div>
                <p className="font-semibold text-foreground">
                  Localização
                </p>
                <p className="text-muted-foreground">
                  {activity.location}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Calendar className="w-5 h-5 text-primary mt-1" />
              <div>
                <p className="font-semibold text-foreground">
                  Data
                </p>
                <p className="text-muted-foreground">
                  {activity.date}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-primary mt-1" />
              <div>
                <p className="font-semibold text-foreground">
                  Horário
                </p>
                <p className="text-muted-foreground">
                  {activity.time}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Users className="w-5 h-5 text-primary mt-1" />
              <div>
                <p className="font-semibold text-foreground">
                  Vagas
                </p>
                <p className="text-muted-foreground">
                  {activity.spots} disponíveis
                </p>
              </div>
            </div>

          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-foreground mb-3">
              Sobre a Atividade
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              {activity.description}
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={handleParticipate}
              className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#22C55E] text-white font-semibold shadow-lg hover:scale-[1.02] transition"
            >
              Participar
            </button>

            <button
              onClick={() => setSaved(!saved)}
              className={`px-6 py-4 rounded-2xl border transition ${
                saved
                  ? "bg-primary/10 border-primary text-primary"
                  : "bg-card border-border text-foreground hover:bg-secondary"
              }`}
            >
              {saved ? "Salvo" : "Salvar"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}