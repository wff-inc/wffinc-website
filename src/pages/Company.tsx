import { Layout } from "@/components/layout/Layout";
import { MapPin, Building2, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Company = () => {
  const { t } = useLanguage();

  const companyInfo = [
    { labelKey: "company.info.name.label", valueKey: "company.info.name.value" },
    { labelKey: "company.info.address.label", valueKey: "company.info.address.value" },
    { labelKey: "company.info.capital.label", valueKey: "company.info.capital.value" },
    { labelKey: "company.info.ceo.label", valueKey: "company.info.ceo.value" },
    { labelKey: "company.info.business.label", valueKey: "company.info.business.value" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-28 lg:py-40 gradient-washi relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs tracking-[0.4em] text-primary/70 mb-6 block uppercase">
              {t("company.label")}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-light text-foreground mb-8">
              {t("company.title")}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
              {t("company.hero.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-light text-foreground mb-12 text-center">
              {t("company.info.title")}
            </h2>

            <div className="bg-card rounded-lg shadow-soft border border-border/30 overflow-hidden">
              {companyInfo.map((item, index) => (
                <div
                  key={item.labelKey}
                  className={`flex flex-col sm:flex-row ${
                    index !== companyInfo.length - 1 ? "border-b border-border/30" : ""
                  }`}
                >
                  <div className="sm:w-1/3 bg-muted/30 px-6 py-5 sm:py-6">
                    <span className="text-sm font-medium text-foreground tracking-wide">
                      {t(item.labelKey)}
                    </span>
                  </div>
                  <div className="sm:w-2/3 px-6 py-5 sm:py-6">
                    <span className="text-muted-foreground text-sm">{t(item.valueKey)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 lg:py-32 gradient-washi">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-display font-light text-foreground">
                {t("company.vision.title")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="bg-card rounded-lg p-8 lg:p-10 shadow-soft border border-border/30">
                <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6 text-primary/70" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-display font-medium text-foreground mb-4">
                  {t("company.vision.vision.title")}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm font-light">
                  {t("company.vision.vision.desc")}
                </p>
              </div>

              <div className="bg-card rounded-lg p-8 lg:p-10 shadow-soft border border-border/30">
                <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-primary/70" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-display font-medium text-foreground mb-4">
                  {t("company.vision.mission.title")}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm font-light">
                  {t("company.vision.mission.desc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Access Section */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-display font-light text-foreground">
                {t("company.access.title")}
              </h2>
            </div>

            <div className="bg-card rounded-lg shadow-soft border border-border/30 overflow-hidden">
              <div className="aspect-video bg-muted/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-7 h-7 text-primary/70" strokeWidth={1.5} />
                  </div>
                  <p className="text-foreground font-display text-lg mb-2">
                    {t("company.access.address")}
                  </p>
                  <p className="text-sm text-muted-foreground font-light">
                    {t("company.access.station")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Company;
