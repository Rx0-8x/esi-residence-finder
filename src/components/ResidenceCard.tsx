import { Residence } from "@/types/residence";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, DollarSign, Home, Star } from "lucide-react";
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
      <div className="relative h-48 overflow-hidden">
        <img
          src={residence.images[0]}
          alt={language === 'fr' ? residence.name : residence.nameAr}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {residence.featured && (
          <Badge className="absolute top-3 right-3 bg-secondary text-white border-0">
            <Star className="mr-1 h-3 w-3 fill-current" />
            {t("Recommandé", "موصى به")}
          </Badge>
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
            {residence.distanceFromESI} km {t("de l'ESI", "من ESI")}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {language === 'fr' ? residence.name : residence.nameAr}
          </h3>
          <div className="flex items-start text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
            <span className="line-clamp-2">
              {language === 'fr' ? residence.address : residence.addressAr}
            </span>
          </div>
        </div>

        {/* Price Range */}
        <div className="flex items-center justify-between py-3 border-t border-border">
          <div className="flex items-center text-sm">
            <DollarSign className="h-4 w-4 mr-1 text-primary" />
            <span className="font-semibold text-lg">
              {residence.priceRange.min} - {residence.priceRange.max}
            </span>
            <span className="text-muted-foreground ml-1">MAD/mois</span>
          </div>
        </div>

        {/* Room Types */}
        <div className="flex items-center space-x-2 text-sm">
          <Home className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">
            {residence.roomTypes.length} {t("types de chambres", "أنواع الغرف")}
          </span>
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
