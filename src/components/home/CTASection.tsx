import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="py-28 lg:py-40 gradient-sunset text-primary-foreground relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-40 bg-gradient-to-b from-transparent via-primary-foreground/10 to-transparent" />
        <div className="absolute bottom-0 right-1/3 w-px h-32 bg-gradient-to-t from-transparent via-primary-foreground/10 to-transparent" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-medium mb-8 leading-tight text-primary-foreground">
            {t("cta.title")}
          </h2>
          <p className="text-base md:text-lg text-primary-foreground/80 mb-12 leading-relaxed font-light">
            {t("cta.description")}
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Button
              asChild
              size="xl"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-medium hover:shadow-large transition-all duration-300"
            >
              <Link to="/contact">
                <Mail className="w-4 h-4 mr-3" />
                {t("cta.contact")}
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/company">
                {t("cta.company")}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
