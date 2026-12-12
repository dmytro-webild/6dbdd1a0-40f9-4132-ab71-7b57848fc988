import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";

type ExperienceItem = {
  title?: string;
  treatment?: string;
  detail: string;
  imageSrc?: string;
  beforeSrc?: string;
  afterSrc?: string;
  tag?: string;
};

interface FeaturesResultsComparisonProps {
  tag: string;
  title: string;
  description: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  items: ExperienceItem[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  beforeLabel?: string;
  afterLabel?: string;
}

const FeaturesResultsComparison = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  items,
  textAnimation,
}: FeaturesResultsComparisonProps) => {
  const duplicated = [...items, ...items, ...items, ...items];

  return (
    <section aria-label="Experience section" className="pt-20 pb-10">
      <div className="flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center w-content-width mx-auto gap-2">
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

          {(primaryButton || secondaryButton) && (
            <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
              {primaryButton && <Button text={primaryButton.text} href={primaryButton.href} variant="primary" />}
              {secondaryButton && <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary" animationDelay={0.1} />}
            </div>
          )}
        </div>

        <ScrollReveal variant="slide-up">
          <div className="w-content-width mx-auto overflow-hidden mask-fade-x-medium">
            <div className="flex w-max animate-marquee-horizontal" style={{ animationDuration: "50s" }}>
              {duplicated.map((item, i) => {
                const itemTitle = item.title || item.treatment || "";
                const itemImage = item.imageSrc || item.afterSrc || item.beforeSrc || "";

                return (
                  <div key={i} className="shrink-0 w-80 md:w-105 2xl:w-120 mb-10 mr-4 md:mr-6 flex flex-col gap-3 xl:gap-3.5 2xl:gap-4 p-3.5 xl:p-4 2xl:p-5 card rounded">
                    <div className="relative overflow-hidden w-full aspect-16/10 rounded">
                      <ImageOrVideo
                        imageSrc={itemImage}
                        className="absolute inset-0 object-cover w-full h-full rounded transition-transform duration-500 hover:scale-105"
                        data-illustrative="true"
                      />
                      {item.tag && (
                        <div className="absolute top-3 left-3 px-3 py-1 text-xs font-medium card rounded bg-background/80 backdrop-blur-sm">
                          {item.tag}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 p-2">
                      <h3 className="text-xl md:text-2xl font-semibold leading-snug">
                        {itemTitle}
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed text-foreground/85">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FeaturesResultsComparison;
