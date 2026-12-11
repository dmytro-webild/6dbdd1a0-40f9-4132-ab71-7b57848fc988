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
          imageSrc="https://img.b2bpic.net/free-photo/top-view-man-massaging-client_23-2148531269.jpg"
          avatarsSrc={[
            "https://img.b2bpic.net/free-photo/young-asian-sexy-beautiful-woman-pink-bikini-sitting-swimming-pool-slim-tanned-skin-glamour-accessories-bracelets-relaxed-smiling-sensual-summer-vacation_285396-5860.jpg",
            "https://img.b2bpic.net/free-photo/young-woman-relaxing-her-home-balcony_23-2149122062.jpg",
            "https://img.b2bpic.net/free-photo/woman-looking-mirror-home-checking-her-face_1150-5180.jpg",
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
              imageSrc: "https://img.b2bpic.net/free-photo/young-naked-woman-relaxing-spa-salon_176420-7535.jpg",
            },
            {
              name: "Massagem Terapêutica",
              role: "Foco em pontos de dor e tensão muscular acumulada",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-therapist-massaging-back_23-2148882155.jpg",
            },
            {
              name: "Drenagem Linfática",
              role: "Estímulo da circulação e redução de retenção de líquidos e inchaço",
              imageSrc: "https://img.b2bpic.net/free-photo/knee-massage-with-cream-deep-care-spa-touch_169016-69658.jpg",
            },
            {
              name: "Massagem Modeladora",
              role: "Manobras firmes e ritmadas para contorno e ativação da circulação",
              imageSrc: "https://img.b2bpic.net/free-photo/deep-thumb-massage-calf-spa-trigger-release_169016-69390.jpg",
            },
            {
              name: "Liberação Miofascial",
              role: "Alívio de nós de tensão e melhora da flexibilidade e mobilidade",
              imageSrc: "https://img.b2bpic.net/free-photo/massage-woman-spa-salon_1385-266.jpg",
            },
            {
              name: "Reflexologia Podal",
              role: "Pressão em pontos estratégicos dos pés para bem-estar integrado",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-receiving-foot-massage-service-from-masseuse-close-up-hand-foot-relax-foot-massage-therapy-service-concept_1150-13731.jpg",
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
              beforeSrc: "https://img.b2bpic.net/free-photo/expressive-young-lady-posing-studio_176474-71909.jpg",
              afterSrc: "https://img.b2bpic.net/free-photo/woman-relaxing-spa_23-2148000576.jpg",
            },
            {
              treatment: "Redução da Retenção de Líquidos",
              detail: "Estímulo da circulação linfática e sensação de desinchaço corporal.",
              beforeSrc: "https://img.b2bpic.net/free-photo/woman-taking-care-her-nails_23-2149270572.jpg",
              afterSrc: "https://img.b2bpic.net/free-photo/close-up-feet-young-woman-middle-reflexology-session-health-spa_662251-1943.jpg",
            },
            {
              treatment: "Recuperação de Mobilidade",
              detail: "Descompressão de nós de dor nas costas e ombros para maior conforto.",
              beforeSrc: "https://img.b2bpic.net/free-photo/front-view-woman-doing-stretching-exercise_23-2148303348.jpg",
              afterSrc: "https://img.b2bpic.net/free-photo/woman-with-visible-abs-doing-fitness_23-2150165245.jpg",
            },
            {
              treatment: "Renovação de Energias",
              detail: "Ambiente tranquilo e toque terapêutico para restaurar o equilíbrio.",
              beforeSrc: "https://img.b2bpic.net/free-photo/young-handsome-man-grey-shirt-wants-sleep-making-sleep-gesture-holding-palms-together-leaning-head-palms_141793-55184.jpg",
              afterSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-woman-beach_23-2148723420.jpg",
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
            { name: "Cliente 1", imageSrc: "https://img.b2bpic.net/free-photo/closeup-portrait-charming-blond-girl-lovely-white-dress-with-beaming-smile-looking-camera-feeling-happy-cheerful-enjoying-sunny-romantic-spring-days-pink-background_1258-95548.jpg" },
            { name: "Cliente 2", imageSrc: "https://img.b2bpic.net/free-photo/joyful-business-woman-with-coffee-cup_23-2148095746.jpg" },
            { name: "Cliente 3", imageSrc: "https://img.b2bpic.net/free-photo/portrait-attractive-casually-dressed-young-woman-with-wavy-hair-no-make-up-sitting-basket-armchair_343059-361.jpg" },
            { name: "Cliente 4", imageSrc: "https://img.b2bpic.net/free-photo/woman-sitting-bed-after-shower-wearing-towels_273609-13224.jpg" },
            { name: "Cliente 5", imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-woman-posing_23-2149213122.jpg" },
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
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-massage-session_23-2148824095.jpg",
            },
            {
              name: "Ambiente Sereno e Acolhedor",
              role: "Espaço tranquilo preparado para o seu descanso completo",
              imageSrc: "https://img.b2bpic.net/free-photo/spa-treatment-dark-wall_176420-8941.jpg",
            },
            {
              name: "Localização no Itaim Bibi",
              role: "Edifício Talent Office Center - Rua João Cachoeira, 488, Sala 505",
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
