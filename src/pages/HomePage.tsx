import { ShieldCheck, Clock, Star, Heart, MapPin } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayMarquee from "@/components/sections/hero/HeroOverlayMarquee";
import TeamGlassCards from "@/components/sections/team/TeamGlassCards";
import FeaturesResultsComparison from "@/components/sections/features/FeaturesResultsComparison";
import TestimonialTrustCard from "@/components/sections/testimonial/TestimonialTrustCard";
import TeamOverlayCardsGrid from "@/components/sections/team/TeamOverlayCardsGrid";
import FaqSimple from "@/components/sections/faq/FaqSimple";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";

const whatsappUrl = "https://wa.me/5511980551882?text=Ol%C3%A1!%20Conheci%20a%20SM%20Suzana%20Marinho%20Est%C3%A9tica%20pelo%20site%20e%20gostaria%20de%20consultar%20os%20servi%C3%A7os%20e%20hor%C3%A1rios%20dispon%C3%ADveis.";
const googleReviewsUrl = "https://www.google.com/maps/search/?api=1&query=Rua+Jo%C3%A3o+Cachoeira,+488,+Sala+505,+Itaim+Bibi,+S%C3%A3o+Paulo+-+SP,+04535-002";

export default function HomePage() {
  return (
    <StyleProvider siteBackground="aurora" heroBackground="none" buttonVariant="arrow">
      <SiteBackgroundSlot />

      <div id="hero" data-section="hero">
        <HeroOverlayMarquee
          textAnimation="fade-blur"
          tag="SM Suzana Marinho Estética · Itaim Bibi"
          title="Seu momento de cuidado, equilíbrio e bem-estar."
          description="Uma experiência de massoterapia e cuidado individualizado no coração do Itaim Bibi."
          primaryButton={{ text: "Agendar meu horário", href: whatsappUrl }}
          secondaryButton={{ text: "Conhecer os serviços", href: "#services" }}
          imageSrc="photo://relaxing massage session luxury spa therapy massage oil hands therapist"
          avatarsSrc={[
            "photo://relaxed smiling woman portrait client spa",
            "photo://serene woman portrait wellness client",
            "photo://happy customer woman spa review portrait",
          ]}
          avatarsLabel="Destaque de 104 avaliações 5.0 ★ no Google"
          items={[
            { text: "104 Avaliações no Google (5.0 ★)", icon: Star },
            { text: "Massoterapia Especializada", icon: Heart },
            { text: "Cuidado Individualizado", icon: ShieldCheck },
            { text: "Itaim Bibi - São Paulo", icon: MapPin },
            { text: "Atendimento até 20h", icon: Clock },
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <TeamGlassCards
          textAnimation="fade-blur"
          tag="Nossos Serviços"
          title="Massoterapia & Cuidado Corporal"
          description="Técnicas especializadas de massagem voltadas para o alívio de tensões, redução do estresse e bem-estar corporal."
          primaryButton={{ text: "Agendar via WhatsApp", href: whatsappUrl }}
          members={[
            {
              name: "Massagem Relaxante",
              role: "Alívio de tensões do dia a dia e relaxamento profundo do corpo e mente",
              imageSrc: "photo://relaxing back massage therapy session spa candles ambiance",
            },
            {
              name: "Massagem Terapêutica",
              role: "Foco em pontos de dor e tensão muscular acumulada",
              imageSrc: "photo://deep tissue therapeutic massage therapy hands on back",
            },
            {
              name: "Drenagem Linfática",
              role: "Estímulo da circulação e redução de retenção de líquidos e inchaço",
              imageSrc: "photo://lymphatic drainage massage treatment gentle touch legs",
            },
            {
              name: "Massagem Modeladora",
              role: "Manobras firmes e ritmadas para contorno e ativação da circulação",
              imageSrc: "photo://body contouring massage session firm pressure treatment",
            },
            {
              name: "Liberação Miofascial",
              role: "Alívio de nós de tensão e melhora da flexibilidade e mobilidade",
              imageSrc: "photo://myofascial release massage physical therapist hands shoulders",
            },
            {
              name: "Reflexologia Podal",
              role: "Pressão em pontos estratégicos dos pés para bem-estar integrado",
              imageSrc: "photo://foot reflexology spa massage treatment relaxed setting",
            },
          ]}
        />
      </div>

      <div id="results" data-section="results">
        <FeaturesResultsComparison
          textAnimation="fade-blur"
          tag="Transformação & Bem-Estar"
          title="Sinta a Diferença a Cada Sessão"
          description="A massoterapia individualizada proporciona alívio de tensões, renovação de energias e leveza para a sua rotina."
          beforeLabel="Antes"
          afterLabel="Após a Sessão"
          primaryButton={{ text: "Consultar Horários Disponíveis", href: whatsappUrl }}
          items={[
            {
              treatment: "Alívio de Tensões e Estresse",
              detail: "Redução do estresse diário e relaxamento muscular profundo.",
              beforeSrc: "photo://tired stressed person holding neck tension portrait",
              afterSrc: "photo://relaxed peaceful serene person enjoying spa calm",
            },
            {
              treatment: "Redução da Retenção de Líquidos",
              detail: "Estímulo da circulação linfática e sensação de desinchaço corporal.",
              beforeSrc: "photo://tired legs feet discomfort spa wellness concept",
              afterSrc: "photo://smooth light legs wellness spa massage treatment",
            },
            {
              treatment: "Recuperação de Mobilidade",
              detail: "Descompressão de nós de dor nas costas e ombros para maior conforto.",
              beforeSrc: "photo://back stiffness posture tension concept",
              afterSrc: "photo://healthy back posture relaxed shoulders wellness",
            },
            {
              treatment: "Renovação de Energias",
              detail: "Ambiente tranquilo e toque terapêutico para restaurar o equilíbrio.",
              beforeSrc: "photo://fatigue exhaustion face portrait",
              afterSrc: "photo://glowing relaxed smiling face well being",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialTrustCard
          textAnimation="fade-blur"
          quote="Classificação 5,0 estrelas com base em 104 avaliações no Google. Nossos clientes destacam a excelência no atendimento, a atenção em cada detalhe e o ambiente acolhedor no Itaim Bibi."
          rating={5}
          author="Destaque de 104 Avaliações Reais no Google · SM Suzana Marinho Estética"
          button={{ text: "Ver Avaliações Reais no Google", href: googleReviewsUrl }}
          avatars={[
            { name: "Cliente 1", imageSrc: "photo://happy client woman portrait smiling spa" },
            { name: "Cliente 2", imageSrc: "photo://satisfied customer woman serene portrait" },
            { name: "Cliente 3", imageSrc: "photo://relaxed woman client review portrait" },
            { name: "Cliente 4", imageSrc: "photo://smiling female client spa review" },
            { name: "Cliente 5", imageSrc: "photo://well-rested woman portrait client review" },
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TeamOverlayCardsGrid
          textAnimation="fade-blur"
          tag="Sobre Nós"
          title="Cuidado em cada detalhe."
          description="Na SM Suzana Marinho Estética, o cuidado e o bem-estar estão no centro de cada atendimento. Um espaço dedicado à tranquilidade e à atenção individual, proporcionando momentos especiais de cuidado."
          primaryButton={{ text: "Agendar Horário no WhatsApp", href: whatsappUrl }}
          members={[
            {
              name: "Atendimento Individualizado",
              role: "Atenção exclusiva e técnicas adaptadas às suas necessidades",
              imageSrc: "photo://relaxing massage session therapist hands soothing light",
            },
            {
              name: "Ambiente Sereno e Acolhedor",
              role: "Espaço tranquilo preparado para o seu descanso completo",
              imageSrc: "photo://serene massage room spa candles towels warm ambient lighting",
            },
            {
              name: "Localização no Itaim Bibi",
              role: "Edifício Talent Office Center - Rua João Cachoeira, 488, Sala 505",
              imageSrc: "photo://modern elegant office entrance lobby itaim bibi sao paulo",
            },
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSimple
          textAnimation="fade-blur"
          tag="FAQ"
          title="Perguntas Frequentes"
          description="Tudo o que você precisa saber antes da sua sessão na SM Suzana Marinho Estética."
          primaryButton={{ text: "Dúvidas? Fale no WhatsApp", href: whatsappUrl }}
          items={[
            {
              question: "Como funciona o agendamento de horários?",
              answer: "O agendamento é realizado de forma prática pelo nosso WhatsApp comercial. Basta clicar em 'Agendar meu horário' para escolher o dia e horário de sua preferência.",
            },
            {
              question: "Qual a duração de cada sessão de massoterapia?",
              answer: "As sessões possuem duração flexível de 50 a 90 minutos, permitindo focar de maneira detalhada nas áreas de maior tensão do seu corpo.",
            },
            {
              question: "Quais técnicas de massoterapia são oferecidas?",
              answer: "Oferecemos Massagem Relaxante, Massagem Terapêutica, Drenagem Linfática, Massagem Modeladora, Liberação Miofascial e Reflexologia Podal.",
            },
            {
              question: "Onde o espaço está localizado no Itaim Bibi?",
              answer: "Estamos no Edifício Talent Office Center, localizado na Rua João Cachoeira, 488, Sala 505, no bairro Itaim Bibi em São Paulo – SP (CEP 04535-002).",
            },
            {
              question: "Qual o horário de atendimento?",
              answer: "O atendimento funciona com fechamento informado às 20h. Outros horários especiais podem ser confirmados diretamente via WhatsApp.",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          textAnimation="fade-blur"
          tag="Contato & Localização"
          title="Agende Seu Momento de Cuidado"
          description="Preencha suas informações para solicitar um horário ou fale diretamente conosco pelo WhatsApp comercial."
          inputs={[
            { name: "name", type: "text", placeholder: "Seu Nome Completo", required: true },
            { name: "email", type: "email", placeholder: "Seu E-mail", required: true },
            { name: "phone", type: "tel", placeholder: "Seu Telefone / WhatsApp (com DDD)", required: true },
          ]}
          textarea={{ name: "message", placeholder: "Descreva a modalidade ou horário desejado...", rows: 4, required: true }}
          buttonText="Enviar Solicitação"
        />
      </div>
    </StyleProvider>
  );
}
