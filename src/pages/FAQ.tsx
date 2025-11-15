import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const FAQ = () => {
  const { t } = useLanguage();

  const faqs = [
    {
      question: t("Comment réserver une chambre ?", "كيفية حجز غرفة؟"),
      answer: t(
        "Vous pouvez contacter directement la résidence par téléphone ou email. Il est recommandé de visiter la résidence avant de signer le contrat. La plupart des résidences demandent un dépôt de garantie et les premiers mois de loyer à l'avance.",
        "يمكنك الاتصال بالإقامة مباشرة عبر الهاتف أو البريد الإلكتروني. يوصى بزيارة الإقامة قبل التوقيع على العقد. تطلب معظم الإقامات تأمينًا وأول شهرين من الإيجار مقدمًا."
      ),
    },
    {
      question: t("Quels documents sont nécessaires ?", "ما هي المستندات المطلوبة؟"),
      answer: t(
        "Généralement, vous aurez besoin de : carte d'identité nationale ou passeport, certificat de scolarité de l'ESI, justificatif de revenus (pour les parents), et parfois un garant. Chaque résidence peut avoir des exigences spécifiques.",
        "بشكل عام، ستحتاج إلى: بطاقة الهوية الوطنية أو جواز السفر، شهادة دراسية من ESI، إثبات الدخل (للوالدين)، وأحيانًا ضامن. قد يكون لكل إقامة متطلبات خاصة."
      ),
    },
    {
      question: t("Les charges sont-elles incluses dans le prix ?", "هل الرسوم مشمولة في السعر؟"),
      answer: t(
        "Cela varie selon la résidence. Certaines incluent l'eau, l'électricité et l'internet dans le prix, tandis que d'autres les facturent séparément. Vérifiez toujours les détails dans la section 'Notes' de chaque résidence.",
        "يختلف هذا حسب الإقامة. بعضها يشمل الماء والكهرباء والإنترنت في السعر، بينما يفوترها البعض الآخر بشكل منفصل. تحقق دائمًا من التفاصيل في قسم 'ملاحظات' لكل إقامة."
      ),
    },
    {
      question: t("Puis-je visiter la résidence avant de réserver ?", "هل يمكنني زيارة الإقامة قبل الحجز؟"),
      answer: t(
        "Absolument ! Il est fortement recommandé de visiter la résidence en personne. Contactez la résidence pour prendre rendez-vous. Vous pourrez ainsi voir les chambres, les équipements et l'ambiance générale.",
        "بالطبع! يوصى بشدة بزيارة الإقامة شخصيًا. اتصل بالإقامة لتحديد موعد. ستتمكن من رؤية الغرف والمرافق والأجواء العامة."
      ),
    },
    {
      question: t("Y a-t-il des réductions pour les boursiers ?", "هل هناك تخفيضات للمنح الدراسية؟"),
      answer: t(
        "Oui, plusieurs résidences offrent des réductions pour les étudiants boursiers. La Fondation Hassan II et Bayt Al Maârifa donnent notamment la priorité aux boursiers. Présentez votre attestation de bourse lors de la demande.",
        "نعم، تقدم العديد من الإقامات تخفيضات للطلاب الحاصلين على المنح الدراسية. تعطي مؤسسة الحسن الثاني وبيت المعرفة الأولوية للحاصلين على المنح. قدم شهادة المنحة الخاصة بك عند التقديم."
      ),
    },
    {
      question: t("Quelle est la durée minimum du contrat ?", "ما هي المدة الدنيا للعقد؟"),
      answer: t(
        "La plupart des résidences proposent des contrats de 10 mois (année universitaire) ou 12 mois. Certaines acceptent des contrats semestriels. La résidence Souissi offre une flexibilité avec un minimum de 6 mois.",
        "تقدم معظم الإقامات عقودًا لمدة 10 أشهر (السنة الدراسية) أو 12 شهرًا. يقبل البعض عقودًا نصف سنوية. تقدم إقامة السويسي مرونة بحد أدنى 6 أشهر."
      ),
    },
    {
      question: t("Le WiFi est-il inclus et de bonne qualité ?", "هل الواي فاي متضمن وذو جودة جيدة؟"),
      answer: t(
        "Toutes les résidences listées offrent le WiFi. La qualité varie : Bayt Al Maârifa et Souissi ont la fibre optique pour un internet très rapide. Les autres résidences offrent une connexion standard suffisante pour les études et le streaming.",
        "تقدم جميع الإقامات المدرجة الواي فاي. تختلف الجودة: لدى بيت المعرفة والسويسي ألياف بصرية لإنترنت سريع جدًا. تقدم الإقامات الأخرى اتصالاً قياسيًا كافيًا للدراسة والبث."
      ),
    },
    {
      question: t("Quel est le moyen le plus facile pour aller à l'ESI ?", "ما هي أسهل طريقة للوصول إلى ESI؟"),
      answer: t(
        "La résidence Souissi est la plus proche (1.8 km) - accessible à pied ou en vélo. La Fondation Hassan II propose une navette gratuite deux fois par jour. Les autres résidences sont bien desservies par les transports en commun (bus) avec des arrêts à proximité.",
        "إقامة السويسي هي الأقرب (1.8 كم) - يمكن الوصول إليها سيرًا على الأقدام أو بالدراجة. تقدم مؤسسة الحسن الثاني حافلة مجانية مرتين في اليوم. الإقامات الأخرى جيدة الخدمة بوسائل النقل العام (الحافلات) مع محطات قريبة."
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="flex items-center justify-center mb-4">
            <HelpCircle className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            {t("Questions Fréquentes", "الأسئلة الشائعة")}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Trouvez les réponses aux questions les plus courantes sur les résidences étudiantes près de l'ESI Rabat",
              "ابحث عن إجابات للأسئلة الأكثر شيوعًا حول الإقامات الطلابية بالقرب من ESI الرباط"
            )}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto animate-fade-in">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border rounded-lg px-6 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            {t("Vous ne trouvez pas la réponse à votre question ?", "لا تجد إجابة لسؤالك؟")}
          </p>
          <a href="/contact" className="text-primary font-semibold hover:underline">
            {t("Contactez-nous →", "اتصل بنا ←")}
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
