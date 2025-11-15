import { Residence } from "@/data/residences";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

interface ResidenceCardProps {
  residence: Residence;
}

const ResidenceCard = ({ residence }: ResidenceCardProps) => {
  const { language, t } = useLanguage();

  return (
    <Card className="overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-[1.02] group">
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
        <img
          src={residence.image}
          alt={language === 'fr' ? residence.name : residence.nameAr}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-xl font-bold text-white mb-1 drop-shadow-lg">
            {language === 'fr' ? residence.name : residence.nameAr}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div className="flex items-start text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-primary" />
          <span className="line-clamp-2">
            {language === 'fr' ? residence.address : residence.addressAr}
          </span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-3">
          {language === 'fr' ? residence.description : residence.descriptionAr}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between py-3 border-t border-border">
          <div className="flex items-center text-sm">
            <Users className="h-4 w-4 mr-2 text-primary" />
            <span className="font-semibold">{residence.capacity}</span>
            <span className="text-muted-foreground ml-1">{t("étudiants", "طالب")}</span>
          </div>
          <div className="flex items-center text-sm">
            <Phone className="h-4 w-4 mr-2 text-primary" />
            <span className="text-muted-foreground">{t("Contact", "اتصال")}</span>
          </div>
        </div>

        {/* Amenities Preview */}
        <div className="flex flex-wrap gap-2">
          {(language === 'fr' ? residence.amenities : residence.amenitiesAr).slice(0, 3).map((amenity, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {amenity}
            </Badge>
          ))}
          {residence.amenities.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{residence.amenities.length - 3}
            </Badge>
          )}
        </div>

        {/* CTA */}
        <Link to={`/residence/${residence.id}`} className="block">
          <Button className="w-full" variant="default">
            {t("Voir les détails", "عرض التفاصيل")}
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default ResidenceCard;
