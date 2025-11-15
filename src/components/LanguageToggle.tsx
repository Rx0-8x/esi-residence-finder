import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Languages } from "lucide-react";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
      className="flex items-center space-x-2"
    >
      <Languages className="h-4 w-4" />
      <span className="font-medium">{language === 'fr' ? 'العربية' : 'Français'}</span>
    </Button>
  );
};

export default LanguageToggle;
