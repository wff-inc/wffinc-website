import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import wffLogo from "@/assets/wff-logo.png";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <a href="https://wffinc.co.jp/" className="inline-block mb-6">
              <img 
                src={wffLogo} 
                alt="WFF Logo" 
                className="h-14 w-auto object-contain invert"
              />
            </a>
            <p className="text-primary-foreground/75 text-sm leading-relaxed max-w-md font-light">
              {t("footer.description")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-medium mb-6 text-xs tracking-[0.3em] uppercase">{t("footer.nav")}</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors duration-300">
                {t("nav.top")}
              </Link>
              <Link to="/company" className="text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors duration-300">
                {t("nav.company")}
              </Link>
              <Link to="/privacy" className="text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors duration-300">
                {t("nav.privacy")}
              </Link>
              <Link to="/contact" className="text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors duration-300">
                {t("nav.contact")}
              </Link>
            </nav>
          </div>

          {/* Company Details */}
          <div>
            <h4 className="font-medium mb-6 text-xs tracking-[0.3em] uppercase">{t("footer.company")}</h4>
            <address className="not-italic text-sm text-primary-foreground/75 leading-relaxed">
              {t("footer.company.name")}
              <br />
              {t("footer.company.zip")}
              <br />
              {t("footer.company.address")}
            </address>
          </div>
        </div>

        <div className="border-t border-primary-foreground/15 mt-16 pt-10 text-center">
          <p className="text-xs text-primary-foreground/50 tracking-wider">
            © {new Date().getFullYear()} {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
