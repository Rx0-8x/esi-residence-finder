import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@/assets/hero-residence.jpg";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Student residence"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center animate-fade-in-up">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {t(
              "Trouvez votre résidence près de l'ESI Rabat",
              "ابحث عن إقامتك بالقرب من ESI الرباط"
            )}
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            {t(
              "Découvrez les meilleures résidences étudiantes à proximité de votre école. Comparez prix, équipements et distances.",
              "اكتشف أفضل الإقامات الطلابية بالقرب من مدرستك. قارن الأسعار والمرافق والمسافات."
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link to="/residences">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow">
                <Search className="mr-2 h-5 w-5" />
                {t("Explorer les résidences", "استكشاف الإقامات")}
              </Button>
            </Link>
            
            <Link to="/residences">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 text-white border-white hover:bg-white hover:text-primary backdrop-blur-sm">
                <MapPin className="mr-2 h-5 w-5" />
                {t("Voir la carte", "عرض الخريطة")}
              </Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold text-white">4</div>
              <div className="text-sm text-white/80">{t("Résidences", "الإقامات")}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold text-white">1.8km</div>
              <div className="text-sm text-white/80">{t("Plus proche", "الأقرب")}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold text-white">1800</div>
              <div className="text-sm text-white/80">{t("À partir de", "بداية من")} MAD</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg className="w-full h-16 md:h-24 text-background" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 C300,100 600,0 900,50 C1050,75 1150,50 1200,50 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
