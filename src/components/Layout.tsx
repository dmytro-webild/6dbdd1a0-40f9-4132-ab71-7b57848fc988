import { Outlet } from 'react-router-dom';
import NavbarCentered from '@/components/ui/NavbarCentered';
import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarCentered
        logo="SM Suzana Marinho Estética"
        navItems={[
          { name: "Serviços", href: "#services" },
          { name: "Experiência", href: "#results" },
          { name: "Avaliações", href: "#testimonials" },
          { name: "Sobre Nós", href: "#about" },
          { name: "FAQ", href: "#faq" },
          { name: "Contato", href: "#contact" },
        ]}
        ctaButton={{ text: "Agendar horário", href: "https://wa.me/5511980551882?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20SM%20Suzana%20Marinho%20Est%C3%A9tica." }}
      />
      <main className="flex-grow">
        <Outlet />
      </main>
      <WhatsAppButton />
      <FooterSimpleCard
        brand="SM Suzana Marinho Estética"
        columns={[
          {
            title: "Serviços",
            items: [
              { label: "Massagem Relaxante", href: "#services" },
              { label: "Massagem Terapêutica", href: "#services" },
              { label: "Drenagem Linfática", href: "#services" },
              { label: "Liberação Miofascial", href: "#services" },
            ],
          },
          {
            title: "Empresa",
            items: [
              { label: "Sobre Nós", href: "#about" },
              { label: "Experiência", href: "#results" },
              { label: "Avaliações no Google", href: "#testimonials" },
              { label: "Perguntas Frequentes", href: "#faq" },
            ],
          },
          {
            title: "Contato",
            items: [
              { label: "(11) 98055-1882", href: "https://wa.me/5511980551882?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20SM%20Suzana%20Marinho%20Est%C3%A9tica." },
              { label: "Agendar horário", href: "https://wa.me/5511980551882?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20SM%20Suzana%20Marinho%20Est%C3%A9tica." },
              { label: "Talent Office Center - Itaim Bibi, SP", href: "#contact" },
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
