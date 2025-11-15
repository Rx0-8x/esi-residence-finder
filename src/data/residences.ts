export interface Residence {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  address: string;
  addressAr: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  capacity: number;
  amenities: string[];
  amenitiesAr: string[];
  phone: string;
  email: string;
  image: string;
  features: {
    icon: string;
    label: string;
    labelAr: string;
    value: string;
  }[];
}

export const residences: Residence[] = [
  {
    id: "bayt-al-maarifa",
    name: "Bayt Al Maarifa",
    nameAr: "بيت المعرفة",
    description: "A modern student residence offering comfortable accommodation with excellent facilities for ESI students. Located in a convenient area with easy access to campus.",
    descriptionAr: "سكن طلابي حديث يوفر إقامة مريحة مع مرافق ممتازة لطلاب المدرسة العليا للمعلوميات. يقع في منطقة مناسبة مع سهولة الوصول إلى الحرم الجامعي.",
    address: "Avenue Allal El Fassi, Madinat Al Irfane, Rabat",
    addressAr: "شارع علال الفاسي، مدينة العرفان، الرباط",
    city: "Rabat",
    coordinates: {
      lat: 33.9716,
      lng: -6.8498
    },
    capacity: 500,
    amenities: [
      "24/7 Security",
      "High-speed WiFi",
      "Study Rooms",
      "Cafeteria",
      "Laundry Service",
      "Sports Facilities",
      "Common Areas",
      "Parking"
    ],
    amenitiesAr: [
      "حراسة 24/7",
      "واي فاي عالي السرعة",
      "قاعات دراسة",
      "كافتيريا",
      "خدمة غسيل الملابس",
      "مرافق رياضية",
      "مناطق مشتركة",
      "موقف سيارات"
    ],
    phone: "+212 5 37 77 93 77",
    email: "bayt.maarifa@esi.ac.ma",
    image: "/placeholder.svg",
    features: [
      { icon: "users", label: "Capacity", labelAr: "السعة", value: "500 students" },
      { icon: "wifi", label: "Internet", labelAr: "الإنترنت", value: "High-speed WiFi" },
      { icon: "shield", label: "Security", labelAr: "الأمن", value: "24/7 Surveillance" },
      { icon: "utensils", label: "Dining", labelAr: "الطعام", value: "Full Cafeteria" }
    ]
  },
  {
    id: "residence-soussi",
    name: "Residence Soussi",
    nameAr: "الإقامة السوسية",
    description: "A well-established residence providing quality accommodation for students. Features modern amenities and a supportive community environment.",
    descriptionAr: "إقامة راسخة توفر سكنًا عالي الجودة للطلاب. تتميز بوسائل الراحة الحديثة وبيئة مجتمعية داعمة.",
    address: "Hay Riad, Rabat",
    addressAr: "حي الرياض، الرباط",
    city: "Rabat",
    coordinates: {
      lat: 33.9598,
      lng: -6.8666
    },
    capacity: 400,
    amenities: [
      "24/7 Security",
      "WiFi Access",
      "Study Areas",
      "Dining Hall",
      "Recreation Room",
      "Laundry Facilities",
      "Medical Services",
      "Library"
    ],
    amenitiesAr: [
      "حراسة 24/7",
      "خدمة واي فاي",
      "مناطق دراسة",
      "قاعة طعام",
      "غرفة ترفيه",
      "مرافق غسيل",
      "خدمات طبية",
      "مكتبة"
    ],
    phone: "+212 5 37 71 78 79",
    email: "soussi@esi.ac.ma",
    image: "/placeholder.svg",
    features: [
      { icon: "users", label: "Capacity", labelAr: "السعة", value: "400 students" },
      { icon: "book", label: "Library", labelAr: "المكتبة", value: "Study Resources" },
      { icon: "shield", label: "Security", labelAr: "الأمن", value: "24/7 Protection" },
      { icon: "heart", label: "Healthcare", labelAr: "الرعاية الصحية", value: "Medical Services" }
    ]
  },
  {
    id: "fondation-hassan-ii",
    name: "Fondation Hassan II",
    nameAr: "مؤسسة الحسن الثاني",
    description: "A prestigious residence under the Hassan II Foundation, offering premium facilities and services for students pursuing excellence in their studies.",
    descriptionAr: "إقامة مرموقة تحت مؤسسة الحسن الثاني، توفر مرافق وخدمات متميزة للطلاب الساعين للتميز في دراستهم.",
    address: "Avenue Mohammed VI, Souissi, Rabat",
    addressAr: "شارع محمد السادس، السويسي، الرباط",
    city: "Rabat",
    coordinates: {
      lat: 33.9715,
      lng: -6.8638
    },
    capacity: 600,
    amenities: [
      "Premium Security",
      "High-speed Internet",
      "Modern Study Halls",
      "Restaurant",
      "Gym & Sports Complex",
      "Conference Rooms",
      "Green Spaces",
      "Transportation Service"
    ],
    amenitiesAr: [
      "أمن متميز",
      "إنترنت عالي السرعة",
      "قاعات دراسة حديثة",
      "مطعم",
      "صالة رياضية ومجمع رياضي",
      "قاعات مؤتمرات",
      "مساحات خضراء",
      "خدمة نقل"
    ],
    phone: "+212 5 37 65 81 00",
    email: "hassan2@esi.ac.ma",
    image: "/placeholder.svg",
    features: [
      { icon: "users", label: "Capacity", labelAr: "السعة", value: "600 students" },
      { icon: "dumbbell", label: "Sports", labelAr: "الرياضة", value: "Full Gym Complex" },
      { icon: "wifi", label: "Internet", labelAr: "الإنترنت", value: "Ultra-fast WiFi" },
      { icon: "bus", label: "Transport", labelAr: "النقل", value: "Shuttle Service" }
    ]
  },
  {
    id: "residence-moulay-ismail",
    name: "Residence Moulay Ismail",
    nameAr: "إقامة مولاي إسماعيل",
    description: "A comfortable and affordable residence option for ESI students, featuring essential amenities and a friendly community atmosphere.",
    descriptionAr: "خيار إقامة مريح وبأسعار معقولة لطلاب المدرسة العليا للمعلوميات، يتميز بوسائل الراحة الأساسية وأجواء مجتمعية ودية.",
    address: "Avenue Moulay Ismail, Agdal, Rabat",
    addressAr: "شارع مولاي إسماعيل، أكدال، الرباط",
    city: "Rabat",
    coordinates: {
      lat: 33.9667,
      lng: -6.8583
    },
    capacity: 350,
    amenities: [
      "Security Service",
      "WiFi Coverage",
      "Study Rooms",
      "Canteen",
      "Common Kitchen",
      "Laundry Room",
      "TV Room",
      "Bike Storage"
    ],
    amenitiesAr: [
      "خدمة أمن",
      "تغطية واي فاي",
      "غرف دراسة",
      "مقصف",
      "مطبخ مشترك",
      "غرفة غسيل",
      "غرفة تلفزيون",
      "مخزن دراجات"
    ],
    phone: "+212 5 37 77 18 34",
    email: "moulay.ismail@esi.ac.ma",
    image: "/placeholder.svg",
    features: [
      { icon: "users", label: "Capacity", labelAr: "السعة", value: "350 students" },
      { icon: "wifi", label: "Internet", labelAr: "الإنترنت", value: "WiFi Available" },
      { icon: "shield", label: "Security", labelAr: "الأمن", value: "Secure Access" },
      { icon: "coffee", label: "Kitchen", labelAr: "المطبخ", value: "Shared Kitchen" }
    ]
  }
];

export const getResidenceById = (id: string): Residence | undefined => {
  return residences.find(residence => residence.id === id);
};
