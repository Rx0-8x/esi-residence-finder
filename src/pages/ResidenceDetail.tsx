import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResidenceMap from "@/components/ResidenceMap";
import { getResidenceById } from "@/data/residences";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  ArrowLeft,
  CheckCircle,
  Building2,
} from "lucide-react";

const ResidenceDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();

  const residence = getResidenceById(id || "");

  if (!residence) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{t("Résidence non trouvée", "لم يتم العثور على الإقامة")}</h1>
            <Link to="/residences">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t("Retour aux résidences", "العودة إلى الإقامات")}
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 py-12 border-b">
          <div className="container mx-auto px-4">
            <Link to="/residences">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t("Retour", "رجوع")}
              </Button>
            </Link>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {language === 'fr' ? residence.name : residence.nameAr}
                </h1>
                <div className="flex items-start text-muted-foreground mb-4">
                  <MapPin className="h-5 w-5 mr-2 mt-1 flex-shrink-0 text-primary" />
                  <span className="text-lg">{language === 'fr' ? residence.address : residence.addressAr}</span>
                </div>
                <p className="text-lg text-muted-foreground max-w-3xl">
                  {language === 'fr' ? residence.description : residence.descriptionAr}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Badge variant="secondary" className="text-lg py-3 px-6 justify-center">
                  <Building2 className="mr-2 h-5 w-5" />
                  {residence.capacity} {t("étudiants", "طالب")}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Hero Image */}
          <div className="mb-8 animate-fade-in">
            <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-card">
              <img
                src={residence.image}
                alt={residence.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Key Features */}
              <div>
                <h2 className="text-2xl font-bold mb-6">{t("Caractéristiques principales", "الميزات الرئيسية")}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {residence.features.map((feature, index) => (
                    <Card key={index} className="p-4 text-center shadow-card hover:shadow-card-hover transition-all">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-3">
                        <CheckCircle className="h-6 w-6" />
                      </div>
                      <p className="text-sm font-semibold mb-1">
                        {language === 'fr' ? feature.label : feature.labelAr}
                      </p>
                      <p className="text-xs text-muted-foreground">{feature.value}</p>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="text-2xl font-bold mb-6">{t("Équipements et services", "المرافق والخدمات")}</h2>
                <Card className="p-6 shadow-card">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(language === 'fr' ? residence.amenities : residence.amenitiesAr).map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Map */}
              <div>
                <h2 className="text-2xl font-bold mb-4">{t("Localisation", "الموقع")}</h2>
                <p className="text-muted-foreground mb-4">
                  {t(
                    "Voir l'emplacement de la résidence par rapport à l'ESI Rabat",
                    "شاهد موقع الإقامة بالنسبة لـ ESI الرباط"
                  )}
                </p>
                <ResidenceMap residence={residence} height="450px" />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <Card className="p-6 shadow-card sticky top-24">
                <h3 className="text-xl font-bold mb-6">{t("Informations de contact", "معلومات الاتصال")}</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-start space-x-3 mb-4">
                      <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">{t("Téléphone", "الهاتف")}</p>
                        <a 
                          href={`tel:${residence.phone}`} 
                          className="font-medium hover:text-primary transition-colors"
                        >
                          {residence.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">Email</p>
                        <a 
                          href={`mailto:${residence.email}`} 
                          className="font-medium hover:text-primary break-all transition-colors"
                        >
                          {residence.email}
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t space-y-3">
                    <Button className="w-full" size="lg">
                      <Phone className="mr-2 h-5 w-5" />
                      {t("Appeler maintenant", "اتصل الآن")}
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      <Mail className="mr-2 h-5 w-5" />
                      {t("Envoyer un email", "إرسال بريد إلكتروني")}
                    </Button>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground text-center">
                      {t(
                        "Contactez-nous pour plus d'informations ou pour planifier une visite",
                        "اتصل بنا لمزيد من المعلومات أو لتحديد موعد زيارة"
                      )}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Quick Info Card */}
              <Card className="p-6 shadow-card bg-gradient-to-br from-primary/5 to-secondary/5">
                <h3 className="text-lg font-bold mb-4">{t("Informations rapides", "معلومات سريعة")}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("Capacité", "السعة")}</span>
                    <span className="font-semibold">{residence.capacity} {t("étudiants", "طالب")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("Ville", "المدينة")}</span>
                    <span className="font-semibold">{residence.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("Services", "الخدمات")}</span>
                    <span className="font-semibold">{residence.amenities.length}+</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResidenceDetail;
