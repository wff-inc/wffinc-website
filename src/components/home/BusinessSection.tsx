import { Brain, Palette, Globe, Heart, Radio } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import businessBg from "@/assets/business-bg.jpg";

export function BusinessSection() {
  const { t } = useLanguage();

  const businesses = [
    {
      icon: Brain,
      titleKey: "business.ai.title",
      descKey: "business.ai.desc",
    },
    {
      icon: Palette,
      titleKey: "business.content.title",
      descKey: "business.content.desc",
    },
    {
      icon: Globe,
      titleKey: "business.platform.title",
      descKey: "business.platform.desc",
    },
    {
      icon: Heart,
      titleKey: "business.healthcare.title",
      descKey: "business.healthcare.desc",
    },
    {
      icon: Radio,
      titleKey: "business.aisim.title",
      descKey: "business.aisim.desc",
    },
  ];

  return (
    <section className="py-28 lg:py-40 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={businessBg}
          alt="Japanese mountains and ocean"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section Header */}
        <div className="text-center mb-20 lg:mb-28">
          <span className="text-xs tracking-[0.4em] text-secondary mb-6 block uppercase font-medium">
            {t("business.label")}
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium text-gradient-title mb-8">
            {t("business.title")}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-sm md:text-base font-light">
            {t("business.description")}
          </p>
        </div>

        {/* Business Cards - Vertical layout for better title display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {businesses.map((business, index) => (
            <div
              key={business.titleKey}
              className={`group relative bg-card/80 backdrop-blur-sm rounded-lg p-8 lg:p-10 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-medium ${
                index === 3 ? "lg:col-start-1 lg:col-end-2" : ""
              } ${index === 4 ? "lg:col-start-2 lg:col-end-3" : ""}`}
            >
              <div className="flex flex-col">
                <div className="w-14 h-14 rounded-full icon-premium flex items-center justify-center flex-shrink-0 group-hover:shadow-soft transition-all duration-300 mb-5">
                  <business.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[clamp(0.875rem,2vw,1rem)] font-display font-semibold section-title mb-3 whitespace-nowrap">
                    {t(business.titleKey)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-light">
                    {t(business.descKey)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
