import { Outlet } from 'react-router-dom';
import NavbarCentered from '@/components/ui/NavbarCentered';
import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";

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
        ctaButton={{ text: "Agendar Horário", href: "#contact" }}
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
              { label: "Solicitar Agendamento", href: "#contact" },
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
    </StyleProvider>
  );
}
