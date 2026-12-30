import { useRef, useState } from "react";
import { CHAT_URL } from "@/conteudo";

// O chat só é baixado quando alguém clica, para não pesar a abertura do site.
export default function Chat() {
  const [estado, setEstado] = useState<"parado" | "abrindo" | "aberto" | "erro">("parado");
  const criado = useRef(false);

  async function abrir() {
    if (criado.current) return;
    criado.current = true;
    setEstado("abrindo");
    try {
      const [{ createChat }] = await Promise.all([
        import("@n8n/chat"),
        import("@n8n/chat/style.css"),
      ]);
      createChat({
        webhookUrl: CHAT_URL,
        mode: "window",
        showWelcomeScreen: false,
        initialMessages: [
          "Olá! Sou o assistente virtual da Dra. Meiryanne. Como posso ajudar?",
        ],
        i18n: {
          en: {
            title: "Assistente da Dra. Meiryanne",
            subtitle: "Respostas automáticas. Evite enviar dados de saúde por aqui.",
            footer: "",
            getStarted: "Nova conversa",
            inputPlaceholder: "Digite sua mensagem",
            closeButtonTooltip: "Fechar",
          },
        },
      });
      setEstado("aberto");
      // O widget nasce fechado; o clique já foi dado no nosso botão.
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>("#n8n-chat .chat-window-toggle")?.click(),
      );
    } catch {
      criado.current = false;
      setEstado("erro");
    }
  }

  if (estado === "aberto") return null;
  return (
    <button type="button" className="abrir-chat" onClick={abrir} disabled={estado === "abrindo"}>
      {estado === "abrindo"
        ? "Abrindo o chat"
        : estado === "erro"
          ? "O chat não abriu. Tentar de novo"
          : "Tirar dúvida no chat"}
    </button>
  );
}
