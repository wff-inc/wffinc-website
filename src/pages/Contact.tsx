import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Building2, User, MessageSquare, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    message: "",
    website: "", // Honeypot field - should remain empty
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (error) {
        throw error;
      }

      if (!data.success) {
        throw new Error(data.error || 'メール送信に失敗しました');
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      toast({
        title: t("contact.toast.title"),
        description: t("contact.toast.description"),
      });
    } catch (error: any) {
      console.error('Contact form error:', error);
      setIsSubmitting(false);
      toast({
        title: "エラー",
        description: error.message || "送信に失敗しました。しばらくしてから再度お試しください。",
        variant: "destructive",
      });
    }
  };

  if (isSubmitted) {
    return (
      <Layout>
        <section className="py-40 lg:py-56 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-lg mx-auto text-center">
              <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10 text-primary/70" strokeWidth={1.5} />
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-light text-foreground mb-4">
                {t("contact.success.title")}
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-10 font-light">
                {t("contact.success.message")}
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ company: "", name: "", email: "", message: "", website: "" });
                }}
                className="border-border/50"
              >
                {t("contact.success.new")}
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-28 lg:py-36 gradient-washi relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs tracking-[0.4em] text-primary/70 mb-6 block uppercase">
              {t("contact.label")}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-light text-foreground mb-8">
              {t("contact.title")}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
              {t("contact.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-lg p-8 lg:p-12 shadow-soft border border-border/30">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Company */}
                <div className="space-y-3">
                  <Label htmlFor="company" className="flex items-center gap-2 text-sm font-medium">
                    <Building2 className="w-4 h-4 text-primary/60" strokeWidth={1.5} />
                    {t("contact.form.company")}
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t("contact.form.company.placeholder")}
                    className="h-12 border-border/50 focus:border-primary/50"
                  />
                </div>

                {/* Name */}
                <div className="space-y-3">
                  <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
                    <User className="w-4 h-4 text-primary/60" strokeWidth={1.5} />
                    {t("contact.form.name")} <span className="text-destructive">{t("contact.form.required")}</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("contact.form.name.placeholder")}
                    required
                    className="h-12 border-border/50 focus:border-primary/50"
                  />
                </div>

                {/* Email */}
                <div className="space-y-3">
                  <Label htmlFor="email" className="flex items-center gap-2 text-sm font-medium">
                    <Mail className="w-4 h-4 text-primary/60" strokeWidth={1.5} />
                    {t("contact.form.email")} <span className="text-destructive">{t("contact.form.required")}</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("contact.form.email.placeholder")}
                    required
                    className="h-12 border-border/50 focus:border-primary/50"
                  />
                </div>

                {/* Message */}
                <div className="space-y-3">
                  <Label htmlFor="message" className="flex items-center gap-2 text-sm font-medium">
                    <MessageSquare className="w-4 h-4 text-primary/60" strokeWidth={1.5} />
                    {t("contact.form.message")} <span className="text-destructive">{t("contact.form.required")}</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t("contact.form.message.placeholder")}
                    required
                    rows={6}
                    className="resize-none border-border/50 focus:border-primary/50"
                  />
                </div>

                {/* Privacy Notice */}
                <p className="text-sm text-muted-foreground font-light">
                  {t("contact.form.privacy")}
                  <a href="/privacy" className="text-primary hover:underline">
                    {t("contact.form.privacy.link")}
                  </a>
                  {t("contact.form.privacy.suffix")}
                </p>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="nature"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
                      {t("contact.form.submitting")}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {t("contact.form.submit")}
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 lg:py-28 gradient-washi">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card rounded-lg p-8 shadow-soft border border-border/30">
                <h3 className="text-base font-display font-medium text-foreground mb-4">
                  {t("contact.info.company.title")}
                </h3>
                <address className="not-italic text-muted-foreground leading-relaxed text-sm font-light">
                  {t("contact.info.company.name")}
                  <br />
                  {t("contact.info.company.zip")}
                  <br />
                  {t("contact.info.company.address")}
                </address>
              </div>

              <div className="bg-card rounded-lg p-8 shadow-soft border border-border/30">
                <h3 className="text-base font-display font-medium text-foreground mb-4">
                  {t("contact.info.hours.title")}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm font-light">
                  {t("contact.info.hours.weekday")}
                  <br />
                  {t("contact.info.hours.holiday")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
