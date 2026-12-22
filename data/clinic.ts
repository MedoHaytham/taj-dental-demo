/**
 * كل بيانات العيادة في الملف ده.
 * عشان تعمل نسخة لعيادة تانية: غيّر القيم اللي تحت وبس، مفيش أي بيانات مكتوبة
 * جوه الكومبوننتس. لو ضفت خدمة جديدة ضيفها في مصفوفة services بنفس الشكل.
 */

export type Service = {
  /** مفتاح الأيقونة: tooth | braces | filling | crown | whitening | cleaning | implant */
  icon: IconName;
  title: string;
  description: string;
};

export type OpeningDay = {
  day: string;
  /** الوقت بصيغة 24 ساعة، مثال: 16:00 */
  opens: string;
  closes: string;
  closed?: boolean;
};

export type IconName =
  | "tooth"
  | "braces"
  | "filling"
  | "crown"
  | "whitening"
  | "cleaning"
  | "implant";

export type Clinic = {
  name: string;
  tagline: string;
  area: string;
  city: string;
  doctor: { name: string; title: string };
  address: { street: string; landmark: string; building: string; area: string; city: string; postalCode: string };
  phones: { label: string; number: string }[];
  /** رقم الواتساب بصيغة دولية بدون + أو مسافات، مثال: 201234567890 */
  whatsapp: string;
  bookingMessage: string;
  hours: OpeningDay[];
  hoursNote: string;
  services: Service[];
  promo?: string;
};

export const clinic: Clinic = {
  name: "عيادة تاج لطب الأسنان",
  tagline: "عيادة أسنان في حدائق حلوان",
  area: "حدائق حلوان",
  city: "القاهرة",
  doctor: {
    name: "د. محمود العليوي",
    title: "أخصائي طب وجراحة الفم والأسنان",
  },
  address: {
    street: "شارع العشرين البحري",
    landmark: "بجوار سيراميك الرضوان",
    building: "برج 2، الدور الأول",
    area: "حدائق حلوان",
    city: "القاهرة",
    postalCode: "11713",
  },
  phones: [
    { label: "الرقم الأساسي", number: "01509064070" },
    { label: "رقم تاني", number: "01013932768" },
  ],
  whatsapp: "201509064070",
  bookingMessage: "السلام عليكم، عايز أحجز موعد",
  hours: [
    { day: "السبت", opens: "16:00", closes: "23:00" },
    { day: "الأحد", opens: "16:00", closes: "23:00" },
    { day: "الاثنين", opens: "16:00", closes: "23:00" },
    { day: "الثلاثاء", opens: "16:00", closes: "23:00" },
    { day: "الأربعاء", opens: "16:00", closes: "23:00" },
    { day: "الخميس", opens: "16:00", closes: "23:00" },
    { day: "الجمعة", opens: "", closes: "", closed: true },
  ],
  hoursNote: "المواعيد ممكن تتغير، اتصل قبل ما تيجي.",
  services: [
    {
      icon: "braces",
      title: "تقويم أسنان بأقساط مريحة",
      description: "عشان تظبط صف سنانك، والدفع على أقساط.",
    },
    {
      icon: "filling",
      title: "حشو تجميلي كومبوزيت",
      description: "حشو للسنة بلون قريب من لون سنانك.",
    },
    {
      icon: "crown",
      title: "تركيبات زيركون (تلبيسات)",
      description: "تلبيسة زيركون تغطي السنة اللي محتاجاها.",
    },
    {
      icon: "whitening",
      title: "تبييض ليزر",
      description: "لو عايز لون سنانك يبقى أفتح.",
    },
    {
      icon: "cleaning",
      title: "تنظيف الجير والتلميع",
      description: "بنشيل الجير ونلمّع سنانك.",
    },
    {
      icon: "implant",
      title: "تركيبات للأسنان المكسورة والمفقودة",
      description: "تعويض للسنة اللي اتكسرت أو اللي مش موجودة.",
    },
  ],
  promo: "بتتوفر عروض دورية على الكشف والتنظيف",
};

/** 01509064070 -> tel:01509064070 */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** رابط واتساب برسالة الحجز جاهزة */
export const whatsappHref = (c: Clinic = clinic) =>
  `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(c.bookingMessage)}`;

/** رابط خرائط جوجل بالعنوان الكامل */
export const mapsHref = (c: Clinic = clinic) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    [c.name, c.address.street, c.address.area, c.city].join(" "),
  )}`;

/** 16:00 -> "4:00 م" */
export const formatTime = (time: string) => {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);
  const suffix = h < 12 ? "ص" : "م";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const fullAddress = (c: Clinic = clinic) =>
  `${c.address.street}، ${c.address.landmark}، ${c.address.building}، ${c.address.area}، ${c.address.city} ${c.address.postalCode}`;
