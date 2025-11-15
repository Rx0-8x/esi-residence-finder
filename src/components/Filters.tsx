import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Search, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

interface FiltersProps {
  onFilterChange: (filters: FilterValues) => void;
}

export interface FilterValues {
  search: string;
  maxDistance: string;
  maxPrice: string;
  roomType: string;
  amenity: string;
}

const Filters = ({ onFilterChange }: FiltersProps) => {
  const { t } = useLanguage();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterValues>({
    search: "",
    maxDistance: "all",
    maxPrice: "all",
    roomType: "all",
    amenity: "all",
  });

  const handleFilterChange = (key: keyof FilterValues, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <Card className="p-4 md:p-6 space-y-4 shadow-card">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t("Rechercher une résidence...", "ابحث عن إقامة...")}
          className="pl-10"
          value={filters.search}
          onChange={(e) => handleFilterChange("search", e.target.value)}
        />
      </div>

      {/* Toggle Filters Button (Mobile) */}
      <Button
        variant="outline"
        className="w-full md:hidden"
        onClick={() => setShowFilters(!showFilters)}
      >
        <SlidersHorizontal className="mr-2 h-4 w-4" />
        {t("Filtres avancés", "مرشحات متقدمة")}
      </Button>

      {/* Filters Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${showFilters ? 'block' : 'hidden md:grid'}`}>
        {/* Distance Filter */}
        <div className="space-y-2">
          <Label>{t("Distance max", "المسافة القصوى")}</Label>
          <Select value={filters.maxDistance} onValueChange={(value) => handleFilterChange("maxDistance", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("Toutes", "الكل")}</SelectItem>
              <SelectItem value="2">{t("Moins de 2 km", "أقل من 2 كم")}</SelectItem>
              <SelectItem value="3">{t("Moins de 3 km", "أقل من 3 كم")}</SelectItem>
              <SelectItem value="5">{t("Moins de 5 km", "أقل من 5 كم")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price Filter */}
        <div className="space-y-2">
          <Label>{t("Prix max", "السعر الأقصى")}</Label>
          <Select value={filters.maxPrice} onValueChange={(value) => handleFilterChange("maxPrice", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("Tous", "الكل")}</SelectItem>
              <SelectItem value="2000">{t("Moins de 2000 MAD", "أقل من 2000 درهم")}</SelectItem>
              <SelectItem value="3000">{t("Moins de 3000 MAD", "أقل من 3000 درهم")}</SelectItem>
              <SelectItem value="4000">{t("Moins de 4000 MAD", "أقل من 4000 درهم")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Room Type Filter */}
        <div className="space-y-2">
          <Label>{t("Type de chambre", "نوع الغرفة")}</Label>
          <Select value={filters.roomType} onValueChange={(value) => handleFilterChange("roomType", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("Tous", "الكل")}</SelectItem>
              <SelectItem value="simple">{t("Simple", "فردية")}</SelectItem>
              <SelectItem value="double">{t("Double", "مزدوجة")}</SelectItem>
              <SelectItem value="studio">{t("Studio", "استوديو")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Amenity Filter */}
        <div className="space-y-2">
          <Label>{t("Équipement", "المرافق")}</Label>
          <Select value={filters.amenity} onValueChange={(value) => handleFilterChange("amenity", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("Tous", "الكل")}</SelectItem>
              <SelectItem value="wifi">{t("WiFi", "واي فاي")}</SelectItem>
              <SelectItem value="parking">{t("Parking", "موقف سيارات")}</SelectItem>
              <SelectItem value="laundry">{t("Laverie", "مغسلة")}</SelectItem>
              <SelectItem value="gym">{t("Salle de sport", "صالة رياضية")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
};

export default Filters;
