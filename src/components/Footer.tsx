import { Building2, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-muted mt-16 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">ESI Residences</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {t(
                "Votre guide pour trouver la résidence idéale près de l'ESI Rabat.",
                "دليلك لإيجاد الإقامة المثالية بالقرب من ESI الرباط."
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{t("Liens rapides", "روابط سريعة")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("Accueil", "الصفحة الرئيسية")}
                </Link>
              </li>
              <li>
                <Link to="/residences" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("Résidences", "الإقامات")}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Residences */}
          <div>
            <h3 className="font-semibold mb-4">{t("Résidences", "الإقامات")}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Bayt Al Maârifa</li>
              <li>Fondation Hassan II</li>
              <li>Résidence Souissi</li>
              <li>Moulay Ismail</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@esiresidences.ma</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+212 661-00-00-00</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>ESI Rabat, Maroc</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2024 ESI Residences. {t("Tous droits réservés.", "جميع الحقوق محفوظة.")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
