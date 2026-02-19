import { useState, useRef, useCallback } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Mic, Square, Send, Volume2, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

// Mock responses in Portuguese
const mockResponses: Record<string, string> = {
  default:
    "Olá! Sou o assistente virtual da clínica. Posso ajudar com agendamentos, informações sobre consultas e orientações gerais. Como posso ajudá-lo(a)?",
  agendar:
    "Claro! Para agendar uma consulta, preciso das seguintes informações: nome do paciente, data e horário preferidos, e o tipo de consulta (geral, retorno ou teleconsulta). Deseja prosseguir?",
  cancelar:
    "Para cancelar um agendamento, por favor informe o nome do paciente ou o código da consulta. Vou verificar os dados e confirmar o cancelamento.",
  horario:
    "Nossos horários de atendimento são: Segunda a Sexta, das 08h às 18h. Sábado, das 08h às 12h. Domingo e feriados: fechado.",
};

function getMockResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("agendar") || lower.includes("marcar")) return mockResponses.agendar;
  if (lower.includes("cancelar") || lower.includes("desmarcar")) return mockResponses.cancelar;
  if (lower.includes("horário") || lower.includes("horario") || lower.includes("funciona")) return mockResponses.horario;
  return mockResponses.default;
}

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const addMessage = useCallback((role: "user" | "assistant", text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role, text, timestamp: new Date() },
    ]);
  }, []);

  const processInput = useCallback(
    async (text: string) => {
      addMessage("user", text);
      setIsProcessing(true);

      // Simulate STT → LLM → TTS pipeline latency
      await new Promise((r) => setTimeout(r, 1200));

      const response = getMockResponse(text);
      addMessage("assistant", response);
      setIsProcessing(false);
    },
    [addMessage]
  );

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime((t) => {
        if (t >= 4) {
          stopRecording();
          return 4;
        }
        return t + 1;
      });
    }, 1000);
    // In production: navigator.mediaDevices.getUserMedia({ audio: true })
    // then record ~4s and upload to /stt
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    // Mock: simulate transcription result
    processInput("Quero agendar uma consulta para amanhã às 10h");
  };

  const handleSendText = () => {
    if (!textInput.trim()) return;
    processInput(textInput.trim());
    setTextInput("");
  };

  return (
    <AppLayout>
      <div className="animate-fade-in flex flex-col h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)]">
        <div className="mb-4">
          <h1 className="text-2xl font-bold mb-1">Assistente IA</h1>
          <p className="text-muted-foreground text-sm">
            Converse por voz ou texto. Pipeline: STT → LLM → TTS (pt-BR).
          </p>
        </div>

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
          {messages.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
                <Mic size={28} className="text-accent-foreground" />
              </div>
              <h2 className="font-semibold text-lg mb-2">Olá! Como posso ajudar?</h2>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Use o botão de microfone para gravar uma pergunta ou digite abaixo.
                O assistente responde em português.
              </p>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "glass-card rounded-bl-md"
                }`}
              >
                <p>{msg.text}</p>
                {msg.role === "assistant" && (
                  <button className="mt-2 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                    <Volume2 size={12} /> Ouvir resposta
                  </button>
                )}
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start">
              <div className="glass-card rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 size={16} className="animate-spin" /> Processando...
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="border-t border-border pt-4 space-y-3">
          {/* Recording button */}
          <div className="flex items-center justify-center">
            <button
              onMouseDown={startRecording}
              onMouseUp={() => isRecording && stopRecording()}
              onMouseLeave={() => isRecording && stopRecording()}
              className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                isRecording
                  ? "bg-destructive text-destructive-foreground scale-110"
                  : "bg-primary text-primary-foreground hover:scale-105"
              }`}
            >
              {isRecording && (
                <span className="absolute inset-0 rounded-full bg-destructive animate-pulse-ring" />
              )}
              {isRecording ? <Square size={22} /> : <Mic size={22} />}
            </button>
          </div>
          {isRecording && (
            <p className="text-center text-sm text-destructive font-medium">
              Gravando... {recordingTime}s / 4s
            </p>
          )}

          {/* Text input */}
          <div className="flex gap-2">
            <input
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendText()}
              placeholder="Digite sua mensagem..."
              className="flex-1 px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              disabled={isProcessing || isRecording}
            />
            <button
              onClick={handleSendText}
              disabled={!textInput.trim() || isProcessing}
              className="px-4 rounded-lg bg-primary text-primary-foreground disabled:opacity-40 transition-opacity"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
