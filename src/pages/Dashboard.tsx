import { Calendar, Mic, Users, Video } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { mockBookings } from "@/lib/mockData";
import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Consultas Hoje", value: "3", icon: Calendar, color: "bg-primary/10 text-primary" },
  { label: "Pacientes", value: "128", icon: Users, color: "bg-accent text-accent-foreground" },
  { label: "Teleconsultas", value: "5", icon: Video, color: "bg-success/10 text-success" },
  { label: "Interações IA", value: "42", icon: Mic, color: "bg-warning/10 text-warning" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const todayBookings = mockBookings.filter((b) => b.status !== "concluído").slice(0, 3);

  return (
    <AppLayout>
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold mb-1">Bom dia, Doutor(a) 👋</h1>
        <p className="text-muted-foreground mb-8">Aqui está o resumo da sua clínica hoje.</p>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-5">
              <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon size={20} />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => navigate("/consulta")}
            className="glass-card rounded-xl p-6 text-left hover:border-primary/30 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Video size={22} className="text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold group-hover:text-primary transition-colors">Iniciar Teleconsulta</h3>
                <p className="text-sm text-muted-foreground">Entrar na sala de videochamada</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate("/assistente")}
            className="glass-card rounded-xl p-6 text-left hover:border-primary/30 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                <Mic size={22} className="text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold group-hover:text-primary transition-colors">Assistente por Voz</h3>
                <p className="text-sm text-muted-foreground">Pergunte algo ao assistente IA</p>
              </div>
            </div>
          </button>
        </div>

        {/* Upcoming bookings */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Próximos Agendamentos</h2>
            <button
              onClick={() => navigate("/agendamentos")}
              className="text-sm text-primary hover:underline"
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-3">
            {todayBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <p className="font-medium">{booking.patientName}</p>
                  <p className="text-sm text-muted-foreground">{booking.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{booking.time}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    booking.status === "confirmado"
                      ? "bg-success/10 text-success"
                      : "bg-warning/10 text-warning"
                  }`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
