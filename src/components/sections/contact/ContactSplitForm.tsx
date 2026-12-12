import { useState } from "react";
import { MapPin, Phone, Clock, Building2, CheckCircle2, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import { sendContactEmail } from "@/lib/api/email";

type InputField = {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
};

type TextareaField = {
  name: string;
  placeholder: string;
  rows?: number;
  required?: boolean;
};

type ContactSplitFormProps = {
  tag: string;
  title: string;
  description: string;
  inputs: InputField[];
  textarea?: TextareaField;
  buttonText: string;
  onSubmit?: (data: Record<string, string>) => void;
  textAnimation: "slide-up" | "fade-blur" | "fade";
  imageSrc?: string;
  videoSrc?: string;
};

const whatsappUrl = "https://wa.me/5511980551882?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20SM%20Suzana%20Marinho%20Est%C3%A9tica.";
const phoneCallUrl = "tel:+5511980551882";

const ContactSplitForm = ({
  tag,
  title,
  description,
  inputs,
  textarea,
  buttonText,
  onSubmit,
  textAnimation,
}: ContactSplitFormProps) => {
  const [formData, setFormData] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    inputs.forEach((input) => {
      initial[input.name] = "";
    });
    if (textarea) {
      initial[textarea.name] = "";
    }
    return initial;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setIsSuccess(false);
    try {
      await sendContactEmail({ formData });
      onSubmit?.(formData);
      const reset: Record<string, string> = {};
      inputs.forEach((input) => {
        reset[input.name] = "";
      });
      if (textarea) {
        reset[textarea.name] = "";
      }
      setFormData(reset);
      setIsSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao enviar. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section aria-label="Contact section" className="py-20">
      <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-2">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
          />

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
          />
        </div>

        <ScrollReveal variant="slide-up" className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="p-6 md:p-8 card rounded flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-semibold leading-snug">Agendamento Rápido</h3>
                <p className="text-base opacity-80 leading-snug">
                  Escolha agendar diretamente pelo WhatsApp ou nos envie uma mensagem.
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 py-3.5 px-6 rounded bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-base shadow transition-transform active:scale-[0.99] w-full"
              >
                <MessageCircle className="size-5 fill-white" />
                Agendar direto pelo WhatsApp
              </a>

              <div className="relative flex items-center justify-center my-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-foreground/15" />
                </div>
                <span className="relative px-3 bg-background text-xs font-medium uppercase tracking-wider text-foreground/60">
                  Ou preencha abaixo
                </span>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                {inputs.map((input) => (
                  <input
                    key={input.name}
                    type={input.type}
                    placeholder={input.placeholder}
                    value={formData[input.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [input.name]: e.target.value })}
                    required={input.required}
                    aria-label={input.placeholder}
                    className="w-full px-4 py-3 text-base bg-transparent border border-foreground/15 rounded card placeholder:text-foreground/50 focus:border-accent focus:outline-none transition-colors"
                  />
                ))}

                {textarea && (
                  <textarea
                    placeholder={textarea.placeholder}
                    value={formData[textarea.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [textarea.name]: e.target.value })}
                    required={textarea.required}
                    rows={textarea.rows || 3}
                    aria-label={textarea.placeholder}
                    className="w-full px-4 py-3 text-base bg-transparent border border-foreground/15 rounded card placeholder:text-foreground/50 focus:border-accent focus:outline-none resize-none transition-colors"
                  />
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center w-full h-11 px-6 text-sm font-semibold primary-button text-primary-cta-text rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-[0.99]"
                >
                  {isLoading ? "Enviando..." : buttonText}
                </button>

                {isSuccess && (
                  <div className="flex flex-col items-center justify-center gap-3 p-4 rounded card bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-sm font-medium text-center">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
                      <span>Solicitação enviada com sucesso!</span>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded font-semibold text-xs hover:bg-[#20bd5a] transition-colors"
                    >
                      <MessageCircle className="size-4 fill-white" />
                      Confirmar horário no WhatsApp agora
                    </a>
                  </div>
                )}

                {error && (
                  <p className="text-sm text-red-500 text-center font-medium">{error}</p>
                )}
              </form>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="p-6 md:p-8 card rounded flex flex-col gap-5">
              <h3 className="text-2xl font-semibold leading-snug">SM Suzana Marinho Estética</h3>
              
              <div className="flex flex-col gap-4 text-base">
                <div className="flex items-start gap-3">
                  <MapPin className="size-5 shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="font-semibold">Endereço:</p>
                    <p className="opacity-90">Rua João Cachoeira, 488, Sala 505</p>
                    <p className="opacity-90">Itaim Bibi, São Paulo – SP, CEP 04535-002</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Building2 className="size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">Edifício:</p>
                    <p className="opacity-90">Talent Office Center</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">Telefone:</p>
                    <p className="opacity-90">(11) 98055-1882</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">Horário de Atendimento:</p>
                    <p className="opacity-90">Atendimento até 20h. Outros horários devem ser confirmados.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={phoneCallUrl}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded secondary-button text-secondary-cta-text text-sm font-medium hover:opacity-90 transition-opacity w-full"
                >
                  <Phone className="size-4" />
                  Ligar para a Clínica
                </a>
              </div>
            </div>

            <div className="h-72 lg:h-full min-h-[300px] card rounded overflow-hidden">
              <iframe
                title="Google Maps Location - SM Suzana Marinho Estética"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.452814309489!2d-46.6775143!3d-23.5880756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59f77f3e8b41%3A0x6b107e3ef8ecb81a!2sRua%20Jo%C3%A3o%20Cachoeira%2C%20488%20-%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004535-002!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSplitForm;
