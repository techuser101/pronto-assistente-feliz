import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Video, VideoOff, Mic, MicOff, PhoneOff, Monitor } from "lucide-react";

export default function VideoRoom() {
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [inCall, setInCall] = useState(false);
  const [roomId, setRoomId] = useState("sala-001");

  return (
    <AppLayout>
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold mb-1">Teleconsulta</h1>
        <p className="text-muted-foreground mb-6">Sala de videochamada com pacientes via LiveKit.</p>

        {!inCall ? (
          <div className="glass-card rounded-xl p-8 max-w-md mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Video size={28} className="text-primary" />
            </div>
            <h2 className="font-semibold text-lg mb-2">Entrar na Sala</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Informe o ID da sala para iniciar a videochamada.
            </p>
            <input
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="ID da sala"
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={() => setInCall(true)}
              className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Conectar
            </button>
            <p className="text-xs text-muted-foreground mt-4">
              {/* LiveKit SDK will request token from backend /token endpoint */}
              Requer servidor LiveKit configurado com as variáveis de ambiente.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Video area */}
            <div className="relative rounded-xl overflow-hidden bg-foreground/5 aspect-video max-h-[500px] flex items-center justify-center">
              {videoOn ? (
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl">👨‍⚕️</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Câmera ativa — stream LiveKit aparecerá aqui
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Sala: {roomId}</p>
                </div>
              ) : (
                <div className="text-center text-muted-foreground">
                  <VideoOff size={40} className="mx-auto mb-2 opacity-40" />
                  <p className="text-sm">Câmera desligada</p>
                </div>
              )}

              {/* Participant pip */}
              <div className="absolute bottom-4 right-4 w-32 h-24 rounded-lg bg-foreground/10 flex items-center justify-center border border-border">
                <p className="text-xs text-muted-foreground">Paciente</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setMicOn(!micOn)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  micOn ? "bg-secondary text-secondary-foreground" : "bg-destructive text-destructive-foreground"
                }`}
              >
                {micOn ? <Mic size={20} /> : <MicOff size={20} />}
              </button>
              <button
                onClick={() => setVideoOn(!videoOn)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  videoOn ? "bg-secondary text-secondary-foreground" : "bg-destructive text-destructive-foreground"
                }`}
              >
                {videoOn ? <Video size={20} /> : <VideoOff size={20} />}
              </button>
              <button className="w-12 h-12 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                <Monitor size={20} />
              </button>
              <button
                onClick={() => setInCall(false)}
                className="w-12 h-12 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
              >
                <PhoneOff size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
