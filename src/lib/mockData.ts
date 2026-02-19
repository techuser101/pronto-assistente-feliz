export interface Booking {
  id: string;
  patientName: string;
  date: string;
  time: string;
  type: string;
  status: "agendado" | "confirmado" | "cancelado" | "concluído";
  notes?: string;
}

export const mockBookings: Booking[] = [
  {
    id: "1",
    patientName: "Maria Silva",
    date: "2026-02-20",
    time: "09:00",
    type: "Consulta Geral",
    status: "confirmado",
  },
  {
    id: "2",
    patientName: "João Santos",
    date: "2026-02-20",
    time: "10:30",
    type: "Retorno",
    status: "agendado",
  },
  {
    id: "3",
    patientName: "Ana Oliveira",
    date: "2026-02-21",
    time: "14:00",
    type: "Teleconsulta",
    status: "agendado",
    notes: "Paciente prefere videochamada",
  },
  {
    id: "4",
    patientName: "Carlos Pereira",
    date: "2026-02-19",
    time: "11:00",
    type: "Exame",
    status: "concluído",
  },
];
