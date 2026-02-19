import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { mockBookings, type Booking } from "@/lib/mockData";
import { Plus, X, Calendar, Clock } from "lucide-react";

const statusColors: Record<Booking["status"], string> = {
  agendado: "bg-warning/10 text-warning",
  confirmado: "bg-success/10 text-success",
  cancelado: "bg-destructive/10 text-destructive",
  concluído: "bg-muted text-muted-foreground",
};

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ patientName: "", date: "", time: "", type: "Consulta Geral" });

  const handleCreate = () => {
    if (!form.patientName || !form.date || !form.time) return;
    const newBooking: Booking = {
      id: crypto.randomUUID(),
      ...form,
      status: "agendado",
    };
    setBookings((prev) => [newBooking, ...prev]);
    setForm({ patientName: "", date: "", time: "", type: "Consulta Geral" });
    setShowForm(false);
  };

  const handleCancel = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "cancelado" as const } : b))
    );
  };

  return (
    <AppLayout>
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">Agendamentos</h1>
            <p className="text-muted-foreground text-sm">Gerencie consultas e retornos.</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
          >
            {showForm ? <X size={16} /> : <Plus size={16} />}
            {showForm ? "Fechar" : "Novo Agendamento"}
          </button>
        </div>

        {/* Create form */}
        {showForm && (
          <div className="glass-card rounded-xl p-6 mb-6 animate-fade-in">
            <h3 className="font-semibold mb-4">Novo Agendamento</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Paciente</label>
                <input
                  value={form.patientName}
                  onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                  placeholder="Nome do paciente"
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Tipo</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option>Consulta Geral</option>
                  <option>Retorno</option>
                  <option>Teleconsulta</option>
                  <option>Exame</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Data</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Horário</label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
            <button
              onClick={handleCreate}
              disabled={!form.patientName || !form.date || !form.time}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium disabled:opacity-40 hover:opacity-90 transition-opacity"
            >
              Agendar
            </button>
          </div>
        )}

        {/* Bookings list */}
        <div className="space-y-3">
          {bookings.map((booking) => (
            <div key={booking.id} className="glass-card rounded-xl p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {booking.patientName.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{booking.patientName}</p>
                  <p className="text-sm text-muted-foreground">{booking.type}</p>
                  {booking.notes && (
                    <p className="text-xs text-muted-foreground mt-0.5">📝 {booking.notes}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm flex items-center gap-1 text-muted-foreground">
                    <Calendar size={13} /> {booking.date}
                  </p>
                  <p className="text-sm flex items-center gap-1 text-muted-foreground">
                    <Clock size={13} /> {booking.time}
                  </p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[booking.status]}`}>
                  {booking.status}
                </span>
                {booking.status === "agendado" && (
                  <button
                    onClick={() => handleCancel(booking.id)}
                    className="text-xs text-destructive hover:underline"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
