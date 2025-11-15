import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ResidenceCard from "@/components/ResidenceCard";
import Stats from "@/components/Stats";
import { residences } from "@/data/residences";
import { useLanguage } from "@/contexts/LanguageContext";
import { GraduationCap, MapPin, Shield, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const Index = () => {
  const { t } = useLanguage();
  const featuredResidences = residences.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <Hero />

      <main className="flex-1">
        {/* About ESI Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("École Supérieure d'Informatique", "المدرسة العليا للمعلوميات")}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t(
                "L'ESI Rabat est une école d'ingénieurs de référence au Maroc, formant les futurs experts en informatique et technologies de l'information.",
                "ESI الرباط هي مدرسة هندسية رائدة في المغرب، تكوّن خبراء المستقبل في المعلوميات وتكنولوجيا المعلومات."
              )}
            </p>
          </div>

          <Stats />
        </section>

        {/* Features Section */}
        <section className="bg-muted py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              {t("Pourquoi choisir nos résidences ?", "لماذا تختار إقاماتنا؟")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="p-6 text-center shadow-card hover:shadow-card-hover transition-all hover:scale-105">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">{t("Proximité ESI", "قريب من ESI")}</h3>
                <p className="text-muted-foreground">
                  {t(
                    "Toutes les résidences à proximité de l'ESI Rabat pour faciliter vos déplacements",
                    "جميع الإقامات بالقرب من ESI الرباط لتسهيل تنقلاتك"
                  )}
                </p>
              </Card>

              <Card className="p-6 text-center shadow-card hover:shadow-card-hover transition-all hover:scale-105">
                <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-bold text-xl mb-2">{t("Sécurisé", "آمن")}</h3>
                <p className="text-muted-foreground">
                  {t(
                    "Résidences sécurisées avec surveillance 24/7 pour votre tranquillité",
                    "إقامات آمنة مع مراقبة 24/7 لراحة بالك"
                  )}
                </p>
              </Card>

              <Card className="p-6 text-center shadow-card hover:shadow-card-hover transition-all hover:scale-105">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">{t("Tout équipé", "مجهز بالكامل")}</h3>
                <p className="text-muted-foreground">
                  {t(
                    "WiFi haut débit, espaces d'étude et toutes les commodités nécessaires",
                    "واي فاي عالي السرعة ومساحات دراسة وجميع وسائل الراحة الضرورية"
                  )}
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* All Residences */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              {t("Nos Résidences", "إقاماتنا")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Découvrez les 4 résidences partenaires de l'ESI Rabat",
                "اكتشف الإقامات الأربع الشريكة لـ ESI الرباط"
              )}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {featuredResidences.map((residence) => (
              <div key={residence.id} className="animate-fade-in-up">
                <ResidenceCard residence={residence} />
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Prêt à trouver votre résidence ?", "جاهز للعثور على إقامتك؟")}
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            {t(
              "Explorez toutes nos résidences et trouvez celle qui vous convient",
              "استكشف جميع إقاماتنا وابحث عن الأنسب لك"
            )}
          </p>
          <a href="/residences">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl">
              {t("Voir toutes les résidences", "عرض جميع الإقامات")}
            </button>
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
