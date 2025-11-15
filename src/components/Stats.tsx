import { useLanguage } from "@/contexts/LanguageContext";
import { Building2, Users, MapPin, Award } from "lucide-react";

const Stats = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Building2,
      value: "4",
      label: t("Résidences", "إقامات"),
      labelAr: "إقامات"
    },
    {
      icon: Users,
      value: "1850+",
      label: t("Étudiants logés", "طالب مستضاف"),
      labelAr: "طالب مستضاف"
    },
    {
      icon: MapPin,
      value: t("Rabat", "الرباط"),
      label: t("Ville", "مدينة"),
      labelAr: "مدينة"
    },
    {
      icon: Award,
      value: "100%",
      label: t("Satisfaction", "رضا"),
      labelAr: "رضا"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="text-center p-6 rounded-lg bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
              <Icon className="h-6 w-6" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Stats;
