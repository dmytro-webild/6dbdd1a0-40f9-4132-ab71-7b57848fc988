import { Star, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Avatar = {
  name: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

type TestimonialTrustCardProps = {
  quote: string;
  rating?: number;
  author: string;
  avatars?: Avatar[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  button?: { text: string; href: string };
};

const TestimonialTrustCard = ({
  quote,
  rating = 5,
  author,
  textAnimation,
  button,
}: TestimonialTrustCardProps) => {
  const googleReviewsUrl = "https://www.google.com/maps/search/?api=1&query=SM+Suzana+Marinho+Est%C3%A9tica+Rua+Jo%C3%A3o+Cachoeira+488+Itaim+Bibi";

  return (
    <section aria-label="Testimonials section" className="py-20">
      <div className="flex flex-col items-center gap-6 w-content-width mx-auto">
        <ScrollReveal variant="slide-up" className="flex items-center gap-2 px-3 py-1 card rounded w-fit">
          <ShieldCheck className="size-4 text-accent" />
          <span className="text-sm font-medium">
            104 Avaliações no Google (5.0 ★)
          </span>
        </ScrollReveal>

        <ScrollReveal variant="slide-up" delay={0.1} className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`size-6 ${index < rating ? "text-amber-400 fill-amber-400" : "text-foreground/30"}`}
                strokeWidth={1.5}
              />
            ))}
          </div>
          <span className="text-3xl font-bold tracking-tight">5,0 / 5,0</span>
          <span className="text-sm md:text-base font-medium text-foreground/80">
            Com base em <strong className="font-semibold text-foreground">104 avaliações reais</strong> no Google
          </span>
        </ScrollReveal>

        <TextAnimation
          text={quote}
          variant={textAnimation}
          gradientText={true}
          tag="p"
          className="md:max-w-8/10 text-3xl md:text-5xl leading-[1.2] font-semibold text-center text-balance"
        />

        <ScrollReveal variant="slide-up" delay={0.2} className="md:max-w-7/10 text-base md:text-lg leading-relaxed text-center text-balance text-foreground/85">
          <p>{author}</p>
        </ScrollReveal>

        <ScrollReveal variant="slide-up" delay={0.3} className="mt-2">
          <Button
            text={button?.text || "Consultar avaliações no Google"}
            href={button?.href || googleReviewsUrl}
            variant="primary"
            target="_blank"
            rel="noopener noreferrer"
          />
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TestimonialTrustCard;
