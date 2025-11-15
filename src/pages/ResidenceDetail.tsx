import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResidenceMap from "@/components/ResidenceMap";
import { residences } from "@/data/residences";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  DollarSign,
  Phone,
  Mail,
  Home,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Info,
  Wifi,
  Shield,
  Wind,
  Car,
  Coffee,
  BookOpen,
  Users,
  Dumbbell,
  WashingMachine,
  Utensils,
  ChefHat,
  Droplets,
  Bus,
  Shirt,
  Sofa,
  Trees,
  Bed,
  ShieldCheck,
  Thermometer,
} from "lucide-react";
import { useState } from "react";

const iconMap: { [key: string]: any } = {
  wifi: Wifi,
  shield: Shield,
  bed: Bed,
  wind: Wind,
  utensils: Utensils,
  book: BookOpen,
  car: Car,
  "washing-machine": WashingMachine,
  coffee: Coffee,
  "book-open": BookOpen,
  dumbbell: Dumbbell,
  thermometer: Thermometer,
  "chef-hat": ChefHat,
  users: Users,
  trees: Trees,
  home: Home,
  droplets: Droplets,
  bus: Bus,
  shirt: Shirt,
  sofa: Sofa,
  "shield-check": ShieldCheck,
};

const ResidenceDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);

  const residence = residences.find((r) => r.id === id);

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
        <div className="bg-muted py-8 border-b">
          <div className="container mx-auto px-4">
            <Link to="/residences">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t("Retour", "رجوع")}
              </Button>
            </Link>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  {language === 'fr' ? residence.name : residence.nameAr}
                </h1>
                <div className="flex items-start text-muted-foreground">
                  <MapPin className="h-5 w-5 mr-2 mt-1 flex-shrink-0" />
                  <span>{language === 'fr' ? residence.address : residence.addressAr}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="secondary" className="text-lg py-2 px-4">
                  {residence.distanceFromESI} km {t("de l'ESI", "من ESI")}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Image Gallery */}
          <div className="mb-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-3">
                <img
                  src={residence.images[selectedImage]}
                  alt={`${residence.name} - Image ${selectedImage + 1}`}
                  className="w-full h-[400px] md:h-[500px] object-cover rounded-lg shadow-card"
                />
              </div>
              <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
                {residence.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${residence.name} - Thumbnail ${index + 1}`}
                    onClick={() => setSelectedImage(index)}
                    className={`w-24 h-24 md:w-full md:h-32 object-cover rounded-lg cursor-pointer transition-all ${
                      selectedImage === index
                        ? "ring-4 ring-primary shadow-lg scale-105"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Price Range */}
              <Card className="p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{t("À partir de", "بداية من")}</p>
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-primary">{residence.priceRange.min}</span>
                      <span className="text-xl text-muted-foreground ml-2">MAD/mois</span>
                    </div>
                  </div>
                  <DollarSign className="h-12 w-12 text-primary opacity-20" />
                </div>
              </Card>

              {/* Room Types */}
              <div>
                <h2 className="text-2xl font-bold mb-4">{t("Types de chambres", "أنواع الغرف")}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {residence.roomTypes.map((room, index) => (
                    <Card key={index} className="p-4 shadow-card">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center">
                          <Home className="h-5 w-5 text-primary mr-2" />
                          <h3 className="font-semibold">{room.type}</h3>
                        </div>
                        {room.available ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                      <p className="text-2xl font-bold text-primary">{room.price} MAD/mois</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {room.available ? t("Disponible", "متاح") : t("Non disponible", "غير متاح")}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="text-2xl font-bold mb-4">{t("Équipements", "المرافق")}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {residence.amenities.map((amenity, index) => {
                    const Icon = iconMap[amenity.icon] || Home;
                    return (
                      <Card key={index} className="p-4 shadow-card hover:shadow-card-hover transition-shadow">
                        <Icon className="h-6 w-6 text-primary mb-2" />
                        <p className="text-sm font-medium">{amenity.name}</p>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Terms & Notes */}
              <Card className="p-6 shadow-card">
                <div className="flex items-center mb-4">
                  <Info className="h-6 w-6 text-primary mr-2" />
                  <h2 className="text-2xl font-bold">{t("Informations importantes", "معلومات مهمة")}</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">{t("Conditions de location", "شروط الإيجار")}</h3>
                    <p className="text-muted-foreground">
                      {language === 'fr' ? residence.leaseTerms : residence.leaseTermsAr}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{t("Disponibilité", "التوفر")}</h3>
                    <p className="text-muted-foreground">
                      {language === 'fr' ? residence.availability : residence.availabilityAr}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{t("Notes", "ملاحظات")}</h3>
                    <p className="text-muted-foreground">
                      {language === 'fr' ? residence.notes : residence.notesAr}
                    </p>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{t("Caution", "التأمين")}</span>
                      <span className="text-lg font-bold text-primary">{residence.deposit} MAD</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Map */}
              <div>
                <h2 className="text-2xl font-bold mb-4">{t("Localisation", "الموقع")}</h2>
                <ResidenceMap residence={residence} height="400px" />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <Card className="p-6 shadow-card sticky top-24">
                <h3 className="text-xl font-bold mb-4">{t("Contactez-nous", "اتصل بنا")}</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">{t("Téléphone", "الهاتف")}</p>
                      <a href={`tel:${residence.contact.phone}`} className="font-medium hover:text-primary">
                        {residence.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href={`mailto:${residence.contact.email}`} className="font-medium hover:text-primary break-all">
                        {residence.contact.email}
                      </a>
                    </div>
                  </div>
                  <Button className="w-full mt-4" size="lg">
                    {t("Demander une visite", "طلب زيارة")}
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    {t("Envoyer un message", "إرسال رسالة")}
                  </Button>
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
