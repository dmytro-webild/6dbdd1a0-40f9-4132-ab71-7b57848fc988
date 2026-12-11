import { Outlet } from 'react-router-dom';
import NavbarCentered from '@/components/ui/NavbarCentered';
import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const whatsappUrl = "https://wa.me/5511980551882?text=Ol%C3%A1!%20Conheci%20a%20SM%20Suzana%20Marinho%20Est%C3%A9tica%20pelo%20site%20e%20gostaria%20de%20consultar%20os%20servi%C3%A7os%20e%20hor%C3%A1rios%20dispon%C3%ADveis.";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarCentered
        logo="SM Suzana Marinho Estética"
        navItems={[
          { name: "Serviços", href: "#services" },
          { name: "Resultados", href: "#results" },
          { name: "Avaliações", href: "#testimonials" },
          { name: "Sobre Nós", href: "#about" },
          { name: "FAQ", href: "#faq" },
          { name: "Contato", href: "#contact" },
        ]}
        ctaButton={{ text: "Agendar Horário", href: whatsappUrl }}
      />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleCard
        brand="SM Suzana Marinho Estética"
        columns={[
          {
            title: "Serviços",
            items: [
              { label: "Massagem Relaxante", href: "#services" },
              { label: "Massagem Terapêutica", href: "#services" },
              { label: "Drenagem Linfática", href: "#services" },
              { label: "Massagem Modeladora", href: "#services" },
              { label: "Liberação Miofascial", href: "#services" },
            ],
          },
          {
            title: "Empresa",
            items: [
              { label: "Sobre Nós", href: "#about" },
              { label: "Avaliações no Google", href: "#testimonials" },
              { label: "Perguntas Frequentes", href: "#faq" },
              { label: "Localização", href: "#contact" },
            ],
          },
          {
            title: "Contato",
            items: [
              { label: "(11) 98055-1882", href: "tel:+5511980551882" },
              { label: "WhatsApp Comercial", href: whatsappUrl },
              { label: "Rua João Cachoeira, 488 - Itaim Bibi, SP", href: "#contact" },
            ],
          },
        ]}
        copyright="© 2026 SM Suzana Marinho Estética. Todos os direitos reservados."
        links={[
          { label: "Privacidade", href: "#" },
          { label: "Termos", href: "#" },
        ]}
      />
      <WhatsAppButton />
    </StyleProvider>
  );
}
