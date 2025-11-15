import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResidenceCard from "@/components/ResidenceCard";
import { residences } from "@/data/residences";
import { useLanguage } from "@/contexts/LanguageContext";
import { Building2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const Residences = () => {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredResidences = residences.filter((residence) => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      residence.name.toLowerCase().includes(query) ||
      residence.nameAr.includes(query) ||
      residence.address.toLowerCase().includes(query) ||
      residence.addressAr.includes(query) ||
      residence.city.toLowerCase().includes(query)
    );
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

        {/* Search */}
        <div className="mb-8 animate-fade-in max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("Rechercher une résidence...", "ابحث عن إقامة...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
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
