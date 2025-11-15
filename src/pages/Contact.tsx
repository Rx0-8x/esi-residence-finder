import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    residence: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: t("Message envoyé !", "تم إرسال الرسالة!"),
      description: t(
        "Nous vous répondrons dans les plus brefs délais.",
        "سنرد عليك في أقرب وقت ممكن."
      ),
    });
    setFormData({ name: "", email: "", phone: "", residence: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl font-bold mb-4">{t("Contactez-nous", "اتصل بنا")}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Une question ? Besoin d'aide ? N'hésitez pas à nous contacter",
              "سؤال؟ تحتاج مساعدة؟ لا تتردد في الاتصال بنا"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-6 animate-fade-in">
            <Card className="p-6 shadow-card hover:shadow-card-hover transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a
                    href="mailto:info@esiresidences.ma"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    info@esiresidences.ma
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-card hover:shadow-card-hover transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{t("Téléphone", "الهاتف")}</h3>
                  <a
                    href="tel:+212661000000"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +212 661-00-00-00
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-card hover:shadow-card-hover transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{t("Adresse", "العنوان")}</h3>
                  <p className="text-muted-foreground">
                    ESI Rabat
                    <br />
                    Rabat, {t("Maroc", "المغرب")}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 p-8 shadow-card animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">
              {t("Envoyez-nous un message", "أرسل لنا رسالة")}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("Nom complet", "الاسم الكامل")} *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("Votre nom", "اسمك")}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("votre@email.com", "your@email.com")}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">{t("Téléphone", "الهاتف")}</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+212 6XX-XX-XX-XX"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="residence">{t("Résidence concernée", "الإقامة المعنية")}</Label>
                  <Input
                    id="residence"
                    name="residence"
                    value={formData.residence}
                    onChange={handleChange}
                    placeholder={t("Nom de la résidence", "اسم الإقامة")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{t("Message", "رسالة")} *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("Votre message...", "رسالتك...")}
                  rows={6}
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                <Send className="mr-2 h-5 w-5" />
                {t("Envoyer le message", "إرسال الرسالة")}
              </Button>
            </form>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
