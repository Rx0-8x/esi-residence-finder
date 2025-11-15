import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Filters, { FilterValues } from "@/components/Filters";
import ResidenceCard from "@/components/ResidenceCard";
import { residences } from "@/data/residences";
import { useLanguage } from "@/contexts/LanguageContext";
import { Building2 } from "lucide-react";

const Residences = () => {
  const { t } = useLanguage();
  const [filters, setFilters] = useState<FilterValues>({
    search: "",
    maxDistance: "all",
    maxPrice: "all",
    roomType: "all",
    amenity: "all",
  });

  const filteredResidences = residences.filter((residence) => {
    // Search filter
    if (filters.search && 
        !residence.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        !residence.nameAr.includes(filters.search)) {
      return false;
    }

    // Distance filter
    if (filters.maxDistance !== "all" && 
        residence.distanceFromESI > parseFloat(filters.maxDistance)) {
      return false;
    }

    // Price filter
    if (filters.maxPrice !== "all" && 
        residence.priceRange.min > parseFloat(filters.maxPrice)) {
      return false;
    }

    // Room type filter
    if (filters.roomType !== "all") {
      const hasRoomType = residence.roomTypes.some(room => 
        room.type.toLowerCase().includes(filters.roomType)
      );
      if (!hasRoomType) return false;
    }

    // Amenity filter
    if (filters.amenity !== "all") {
      const hasAmenity = residence.amenities.some(amenity => 
        amenity.icon.includes(filters.amenity)
      );
      if (!hasAmenity) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center space-x-3 mb-4">
            <Building2 className="h-8 w-8 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold">
              {t("Résidences Étudiantes", "الإقامات الطلابية")}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            {t(
              "Découvrez toutes les résidences près de l'ESI Rabat",
              "اكتشف جميع الإقامات بالقرب من ESI الرباط"
            )}
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 animate-fade-in">
          <Filters onFilterChange={setFilters} />
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            {filteredResidences.length} {t("résidence(s) trouvée(s)", "إقامة تم العثور عليها")}
          </p>
        </div>

        {/* Residences Grid */}
        {filteredResidences.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {filteredResidences.map((residence) => (
              <div key={residence.id} className="animate-fade-in-up">
                <ResidenceCard residence={residence} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-xl text-muted-foreground">
              {t("Aucune résidence trouvée", "لم يتم العثور على إقامات")}
            </p>
            <p className="text-muted-foreground mt-2">
              {t("Essayez de modifier vos filtres", "حاول تعديل المرشحات الخاصة بك")}
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Residences;
