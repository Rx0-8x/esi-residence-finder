import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ResidenceCard from "@/components/ResidenceCard";
import { residences } from "@/data/residences";
import { useLanguage } from "@/contexts/LanguageContext";
import { Star, MapPin, Shield, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const Index = () => {
  const { t } = useLanguage();
  const featuredResidences = residences.filter((r) => r.featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <Hero />

      <main className="flex-1">
        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center shadow-card hover:shadow-card-hover transition-all hover:scale-105">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">{t("Proximité ESI", "قريب من ESI")}</h3>
              <p className="text-muted-foreground">
                {t(
                  "Toutes les résidences à moins de 5 km de l'ESI Rabat",
                  "جميع الإقامات على بعد أقل من 5 كم من ESI الرباط"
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
                  "Résidences vérifiées avec sécurité 24/7",
                  "إقامات موثوقة مع الأمن 24/7"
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
                  "WiFi, meubles, et toutes les commodités incluses",
                  "واي فاي وأثاث وجميع وسائل الراحة متضمنة"
                )}
              </p>
            </Card>
          </div>
        </section>

        {/* Featured Residences */}
        <section className="bg-muted py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center mb-8">
              <Star className="h-6 w-6 text-secondary mr-2 fill-current" />
              <h2 className="text-3xl font-bold text-center">
                {t("Résidences Recommandées", "الإقامات الموصى بها")}
              </h2>
            </div>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              {t(
                "Nos meilleures recommandations pour les étudiants de l'ESI",
                "أفضل توصياتنا لطلاب ESI"
              )}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {featuredResidences.map((residence) => (
                <div key={residence.id} className="animate-fade-in-up">
                  <ResidenceCard residence={residence} />
                </div>
              ))}
            </div>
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
