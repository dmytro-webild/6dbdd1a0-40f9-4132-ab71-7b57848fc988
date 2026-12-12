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

const whatsappUrl = "https://wa.me/5511980551882?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20SM%20Suzana%20Marinho%20Est%C3%A9tica.";

// Serviços confirmados pela profissional. Serviços adicionais podem ser ativados desmarcando hidden: true
const servicesList = [
  {
    name: "Massagem Relaxante",
    role: "Alívio de tensões do dia a dia e relaxamento profundo do corpo e mente",
    imageSrc: "https://img.b2bpic.net/free-photo/young-naked-woman-relaxing-spa-salon_176420-7535.jpg",
    hidden: false,
  },
  {
    name: "Massagem Terapêutica",
    role: "Foco em pontos de dor e atenção especializada à tensão muscular acumulada",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-therapist-massaging-back_23-2148882155.jpg",
    hidden: false,
  },
  {
    name: "Drenagem Linfática",
    role: "Estímulo da circulação e auxílio na redução da retenção de líquidos e inchaço",
    imageSrc: "https://img.b2bpic.net/free-photo/knee-massage-with-cream-deep-care-spa-touch_169016-69658.jpg",
    hidden: false,
  },
  {
    name: "Liberação Miofascial",
    role: "Alívio de nódulos de tensão e melhora da flexibilidade e mobilidade corporal",
    imageSrc: "https://img.b2bpic.net/free-photo/massage-woman-spa-salon_1385-266.jpg",
    hidden: false,
  },
  // Serviços pendentes de aprovação prévia (editáveis / ocultos)
  {
    name: "Massagem Modeladora",
    role: "Manobras firmes para ativação da circulação e contorno corporal",
    imageSrc: "https://img.b2bpic.net/free-photo/deep-thumb-massage-calf-spa-trigger-release_169016-69390.jpg",
    hidden: true,
  },
  {
    name: "Reflexologia Podal",
    role: "Estímulo em pontos estratégicos dos pés para relaxamento integrado",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-receiving-foot-massage-service-from-masseuse-close-up-hand-foot-relax-foot-massage-therapy-service-concept_1150-13731.jpg?_wi=1",
    hidden: true,
  },
];

export default function HomePage() {
  const confirmedServices = servicesList.filter((service) => !service.hidden);

  return (
    <StyleProvider siteBackground="aurora" heroBackground="none" buttonVariant="arrow">
      <SiteBackgroundSlot />

      <div id="hero" data-section="hero">
        <HeroOverlayMarquee
          textAnimation="fade-blur"
          tag="SM Suzana Marinho Estética · Itaim Bibi"
          title="Seu momento de cuidado, equilíbrio e bem-estar."
          description="Uma experiência de massoterapia e cuidado individualizado no coração do Itaim Bibi."
          primaryButton={{ text: "Agendar horário", href: whatsappUrl }}
          secondaryButton={{ text: "Conhecer os serviços", href: "#services" }}
          imageSrc="https://img.b2bpic.net/free-photo/top-view-man-massaging-client_23-2148531269.jpg"
          avatarsSrc={[
            "https://img.b2bpic.net/free-photo/young-asian-sexy-beautiful-woman-pink-bikini-sitting-swimming-pool-slim-tanned-skin-glamour-accessories-bracelets-relaxed-smiling-sensual-summer-vacation_285396-5860.jpg",
            "https://img.b2bpic.net/free-photo/young-woman-relaxing-her-home-balcony_23-2149122062.jpg",
            "https://img.b2bpic.net/free-photo/woman-looking-mirror-home-checking-her-face_1150-5180.jpg",
          ]}
          avatarsLabel="104 avaliações 5.0 ★ no Google"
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
          description="Técnicas especializadas voltadas para o alívio de tensões, redução do estresse e bem-estar corporal individualizado."
          primaryButton={{ text: "Agendar horário", href: whatsappUrl }}
          members={confirmedServices}
        />
      </div>

      <div id="results" data-section="results">
        <FeaturesResultsComparison
          textAnimation="fade-blur"
          tag="Cuidado & Bem-Estar"
          title="Uma experiência de cuidado e bem-estar"
          description="Momentos de tranquilidade e atenção individualizada no coração do Itaim Bibi, voltados para o equilíbrio do seu corpo e da sua mente."
          primaryButton={{ text: "Agendar atendimento", href: whatsappUrl }}
          items={[
            {
              title: "Ambiente Sereno e Acolhedor",
              detail: "Espaço preparado com climatização, iluminação suave e aroma relaxante para o seu descanso completo.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-relaxing-while-beautician-wrapping-towel-woman-s-head-spa_23-2147939880.jpg",
              tag: "Ambiente Spa",
            },
            {
              title: "Atendimento Exclusivo e Individualizado",
              detail: "Cada sessão é adaptada com atenção aos seus pontos específicos de tensão e ao seu momento de vida.",
              imageSrc: "https://img.b2bpic.net/free-photo/serene-spa-interior-meditation-space_23-2151935116.jpg",
              tag: "Cuidado Pessoal",
            },
            {
              title: "Alívio de Tensões e Estresse Acumulado",
              detail: "Técnicas manuais direcionadas para relaxar a musculatura, descompressão e sensação imediata de leveza.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-receiving-foot-massage-service-from-masseuse-close-up-hand-foot-relax-foot-massage-therapy-service-concept_1150-13731.jpg?_wi=2",
              tag: "Massoterapia",
            },
            {
              title: "Renovação e Equilíbrio Diário",
              detail: "Desconecte-se da rotina acelerada e recarregue suas energias com uma massoterapia acolhedora.",
              imageSrc: "https://img.b2bpic.net/free-photo/two-beds-with-sea-view_1137-126.jpg",
              tag: "Bem-Estar",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialTrustCard
          textAnimation="fade-blur"
          quote="Excelência no atendimento, cuidado individualizado em cada sessão e um ambiente de paz no Itaim Bibi."
          rating={5}
          author="Classificação 5,0 estrelas com base em 104 avaliações reais registradas no Google para a SM Suzana Marinho Estética."
          button={{
            text: "Consultar avaliações no Google",
            href: "https://www.google.com/maps/search/?api=1&query=SM+Suzana+Marinho+Est%C3%A9tica+Rua+Jo%C3%A3o+Cachoeira+488+Itaim+Bibi",
          }}
        />
      </div>

      <div id="about" data-section="about">
        <TeamOverlayCardsGrid
          textAnimation="fade-blur"
          tag="Sobre Nós"
          title="Cuidado em cada detalhe."
          description="Na SM Suzana Marinho Estética, o cuidado e o bem-estar estão no centro de cada atendimento. Um espaço dedicado à tranquilidade e à atenção individualizada."
          primaryButton={{ text: "Agendar horário", href: whatsappUrl }}
          members={[
            {
              name: "Atendimento Individualizado",
              role: "Atenção exclusiva e técnicas adaptadas às suas necessidades",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-massage-session_23-2148824095.jpg",
            },
            {
              name: "Ambiente Sereno e Acolhedor",
              role: "Espaço tranquilo preparado para o seu descanso completo",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NKinWfdFQ3o4wxf6d2dpJBJEvR/uploaded-1797038168928-o051u1rm.jpg",
            },
            {
              name: "Localização no Itaim Bibi",
              role: "Talent Office Center - Rua João Cachoeira, 488, Sala 505",
              imageSrc: "https://img.b2bpic.net/free-photo/living-room-with-white-couch-coffee-table_188544-18668.jpg",
            },
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSimple
          textAnimation="fade-blur"
          tag="FAQ"
          title="Perguntas Frequentes"
          description="Tudo o que você precisa saber sobre o atendimento na SM Suzana Marinho Estética."
          primaryButton={{ text: "Dúvidas? Fale Conosco", href: whatsappUrl }}
          items={[
            {
              question: "Como funciona a confirmação de agendamento e horários?",
              answer: "Todos os agendamentos e horários são confirmados diretamente pelo estabelecimento via WhatsApp ou telefone, garantindo um atendimento individualizado e preparado exclusivamente para você.",
            },
            {
              question: "Qual a duração de cada sessão de massoterapia?",
              answer: "As sessões possuem duração flexível de 50 a 90 minutos, permitindo focar de maneira detalhada nas áreas de maior necessidade do seu corpo.",
            },
            {
              question: "Quais técnicas de massoterapia são oferecidas?",
              answer: "Oferecemos Massagem Relaxante, Massagem Terapêutica, Drenagem Linfática e Liberação Miofascial, entre outros cuidados corporais sob consulta.",
            },
            {
              question: "Onde o espaço está localizado no Itaim Bibi?",
              answer: "Estamos no Edifício Talent Office Center, localizado na Rua João Cachoeira, 488, Sala 505, no bairro Itaim Bibi em São Paulo – SP (CEP 04535-002).",
            },
            {
              question: "Qual é o horário de atendimento do espaço?",
              answer: "O atendimento funciona com fechamento informado às 20h. As vagas e horários disponíveis são confirmados diretamente pelo estabelecimento no momento do contato.",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          textAnimation="fade-blur"
          tag="Contato & Localização"
          title="Agende seu momento de cuidado"
          description="Preencha o formulário abaixo ou solicite seu atendimento diretamente pelo WhatsApp."
          inputs={[
            { name: "name", type: "text", placeholder: "Seu Nome Completo", required: true },
            { name: "phone", type: "tel", placeholder: "Seu Telefone / WhatsApp (com DDD)", required: true },
            { name: "email", type: "email", placeholder: "Seu E-mail (opcional)", required: false },
          ]}
          textarea={{ name: "message", placeholder: "Mensagem ou preferência de horário (opcional)...", rows: 3, required: false }}
          buttonText="Enviar Solicitação"
        />
      </div>
    </StyleProvider>
  );
}
