import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/5511980551882?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20SM%20Suzana%20Marinho%20Est%C3%A9tica.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 group"
    >
      <MessageCircle className="size-6 text-white fill-white shrink-0 group-hover:rotate-12 transition-transform duration-300" />
      <span className="text-sm font-semibold tracking-wide hidden sm:inline-block pr-0.5">
        Agendar pelo WhatsApp
      </span>
    </a>
  );
}
