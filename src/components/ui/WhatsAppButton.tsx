import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/5511980551882?text=Ol%C3%A1!%20Conheci%20a%20SM%20Suzana%20Marinho%20Est%C3%A9tica%20pelo%20site%20e%20gostaria%20de%20consultar%20os%20servi%C3%A7os%20e%20hor%C3%A1rios%20dispon%C3%ADveis.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 group"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
      </span>
      <MessageCircle className="size-5 fill-current" />
      <span className="text-sm font-semibold tracking-wide">
        Agendar Horário
      </span>
    </a>
  );
}
