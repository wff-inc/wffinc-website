import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@/assets/hero-nature.jpg";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Mountain and ocean landscape"
          className="w-full h-full object-cover"
        />
        {/* Enhanced overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-foreground/20" />
      </div>

      {/* Japanese-style decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-8 w-px h-32 bg-gradient-to-b from-transparent via-primary-foreground/30 to-transparent" />
        <div className="absolute top-1/4 right-12 w-px h-48 bg-gradient-to-b from-transparent via-primary-foreground/25 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 lg:px-12 text-center">
        <div className="max-w-5xl mx-auto">
          {/* English subtitle */}
          <p className="text-xs md:text-sm tracking-[0.4em] text-primary-foreground/90 mb-8 opacity-0 animate-fade-in uppercase font-medium drop-shadow-sm">
            Connecting Value to Nature
          </p>

          {/* Main Tagline - Each line never wraps */}
          <h1 className="font-display font-light leading-[1.3] mb-8 opacity-0 animate-fade-in animation-delay-200">
            <span className="block text-[clamp(1.5rem,5vw,4rem)] text-primary-foreground drop-shadow-md whitespace-nowrap">
              {t("hero.title1")}
            </span>
            <span className="block text-[clamp(1.5rem,5vw,4rem)] text-primary-foreground font-normal drop-shadow-md whitespace-nowrap">
              {t("hero.title2")}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-primary-foreground/95 leading-relaxed mb-12 max-w-2xl mx-auto opacity-0 animate-fade-in animation-delay-400 font-light tracking-wide drop-shadow-sm">
            {t("hero.subtitle1")}
            <br className="hidden sm:block" />
            {t("hero.subtitle2")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center opacity-0 animate-fade-in animation-delay-600">
            <Button asChild variant="hero" size="xl">
              <Link to="/company">
                {t("hero.cta.company")}
                <ArrowRight className="w-4 h-4 ml-3" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground/40 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 backdrop-blur-sm">
              <Link to="/contact">{t("hero.cta.contact")}</Link>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in animation-delay-600">
          <div className="flex flex-col items-center gap-4">
            <div className="w-px h-12 bg-gradient-to-b from-primary-foreground/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
