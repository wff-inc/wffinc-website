import { Leaf, Infinity, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import conceptBg from "@/assets/concept-bg.jpg";

export function ConceptSection() {
  const { t } = useLanguage();

  const concepts = [
    {
      icon: Infinity,
      titleKey: "concept.circulation.title",
      descKey: "concept.circulation.desc",
    },
    {
      icon: Users,
      titleKey: "concept.technology.title",
      descKey: "concept.technology.desc",
    },
    {
      icon: Leaf,
      titleKey: "concept.harmony.title",
      descKey: "concept.harmony.desc",
    },
  ];

  return (
    <section className="py-28 lg:py-40 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={conceptBg}
          alt="Zen garden"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85 backdrop-blur-[2px]" />
      </div>

      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section Header */}
        <div className="text-center mb-20 lg:mb-28">
          <span className="text-xs tracking-[0.4em] text-secondary mb-6 block uppercase font-medium">
            {t("concept.label")}
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium text-gradient-title mb-8">
            {t("concept.title")}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-sm md:text-base font-light">
            {t("concept.description")}
          </p>
        </div>

        {/* Concept Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 max-w-6xl mx-auto">
          {concepts.map((concept, index) => (
            <div
              key={concept.titleKey}
              className="group text-center"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="w-20 h-20 rounded-full icon-premium flex items-center justify-center mb-8 mx-auto group-hover:shadow-medium transition-all duration-500">
                <concept.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg md:text-xl font-display font-semibold section-title mb-4 tracking-wide">
                {t(concept.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm font-light">
                {t(concept.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
