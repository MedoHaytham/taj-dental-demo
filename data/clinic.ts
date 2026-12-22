/**
 * كل بيانات العيادة في الملف ده، وكل صفحات الموقع بتقرأ منه.
 * عشان تعمل نسخة لعيادة تانية: غيّر القيم اللي تحت وبس. مفيش أي نص طبي
 * أو بيانات مكتوبة جوه الكومبوننتس.
 */

export type IconName =
  | "tooth"
  | "braces"
  | "filling"
  | "crown"
  | "whitening"
  | "cleaning"
  | "implant";

export type Service = {
  /** المسار: /services/<slug> */
  slug: string;
  icon: IconName;
  /** اسم الخدمة زي ما يظهر في الكروت والقوائم */
  title: string;
  /** سطر واحد للكارت في الصفحة الرئيسية */
  summary: string;
  /** وصف قصير */
  description: string;
  /** إيه هي الخدمة */
  what: string[];
  /** لمين تناسب */
  suits: string[];
  /** بيحصل إيه في الزيارة */
  visit: string[];
  /** عنوان الصفحة في جوجل */
  metaTitle: string;
  /** وصف الصفحة في جوجل */
  metaDescription: string;
};

export type OpeningDay = {
  day: string;
  /** بصيغة 24 ساعة، مثال: 16:00 */
  opens: string;
  closes: string;
  closed?: boolean;
};

export type Clinic = {
  name: string;
  tagline: string;
  area: string;
  city: string;
  doctor: { name: string; title: string };
  address: {
    street: string;
    landmark: string;
    building: string;
    area: string;
    city: string;
    postalCode: string;
  };
  phones: { label: string; number: string }[];
  /** رقم الواتساب بصيغة دولية بدون + أو مسافات */
  whatsapp: string;
  bookingMessage: string;
  hours: OpeningDay[];
  hoursNote: string;
  services: Service[];
  promo?: string;
};

/** رابط الموقع في الإنتاج، بيتستخدم في الـ sitemap والميتا */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://taj-dental-demo.vercel.app";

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
  promo: "بتتوفر عروض دورية على الكشف والتنظيف",
  services: [
    {
      slug: "taqweem",
      icon: "braces",
      title: "تقويم أسنان",
      summary: "ترتيب الأسنان وضبط الإطباق، والدفع على أقساط مريحة.",
      description: "عشان تظبط صف سنانك، والدفع على أقساط.",
      what: [
        "التقويم بيرتب الأسنان المتراكبة أو المتباعدة، وبيضبط إطباق الفكين، عن طريق أسلاك وأقواس بتتظبط على مراحل.",
        "العيادة بتعمل تقويم بأقساط مريحة، والخطة والوقت بيتحددوا بعد الكشف.",
      ],
      suits: [
        "أسنان متراكبة أو متباعدة.",
        "فراغات بين الأسنان.",
        "إطباق مش منتظم أو عضّة بتضايقك.",
      ],
      visit: [
        "زيارة كشف، وأشعة لو محتاجة، ونتكلم في الخطة والمدة.",
        "تركيب التقويم، وبعدها زيارات متابعة دورية للضبط.",
      ],
      metaTitle: "تقويم أسنان في حلوان",
      metaDescription:
        "تقويم أسنان في حدائق حلوان مع د. محمود العليوي، بأقساط مريحة. احجز على واتساب أو اتصل بالعيادة.",
    },
    {
      slug: "hashw",
      icon: "filling",
      title: "حشو تجميلي كومبوزيت",
      summary: "حشو بلون السنة لعلاج التسوس أو كسر بسيط.",
      description: "حشو للسنة بلون قريب من لون سنانك.",
      what: [
        "الحشو التجميلي بيعالج التسوس أو الكسر البسيط في السنة، وبيكون بلون قريب من لون السنة الطبيعية.",
        "بنجهز السنة، بنشيل الجزء التالف، وبنحط الحشو ونظبطه على الإطباق.",
      ],
      suits: [
        "تسوس في سنة أمامية أو خلفية.",
        "كسر بسيط في سنة.",
        "حشو قديم محتاج تغيير.",
      ],
      visit: [
        "كشف وتحديد السنة اللي محتاجة حشو.",
        "تنضيف الجزء التالف وحط الحشو وظبط الإطباق في نفس الجلسة غالبًا.",
      ],
      metaTitle: "حشو تجميلي كومبوزيت في حلوان",
      metaDescription:
        "حشو تجميلي كومبوزيت بلون السنة في حدائق حلوان. كشف وحشو في نفس الجلسة غالبًا، احجز على واتساب.",
    },
    {
      slug: "zircon",
      icon: "crown",
      title: "تركيبات زيركون",
      summary: "تلبيسة زيركون تغطي السنة اللي محتاجاها.",
      description: "تلبيسة زيركون تغطي السنة اللي محتاجاها.",
      what: [
        "تركيبة الزيركون تلبيسة بتغطي السنة كلها، وبتتحط لما السنة تكون متآكلة أو مكسورة وبتحتاج حماية.",
        "التركيبة بتتعمل على مقاس السنة بعد البرد، وبتتركب في زيارة تانية.",
      ],
      suits: [
        "سنة متآكلة كتير أو مكسورة.",
        "سنة بعد علاج عصب.",
        "سنة محتاجة تغطية كاملة.",
      ],
      visit: [
        "كشف وأشعة لتحديد حالة السنة.",
        "برد السنة وأخذ المقاس، وتركيب تلبيسة مؤقتة.",
        "زيارة تانية لتركيب تلبيسة الزيركون.",
      ],
      metaTitle: "تركيبات زيركون في حلوان",
      metaDescription:
        "تركيبات وتلبيسات زيركون في حدائق حلوان مع د. محمود العليوي. كشف وأشعة ومقاس، احجز على واتساب.",
    },
    {
      slug: "tabyid",
      icon: "whitening",
      title: "تبييض ليزر",
      summary: "لو عايز لون سنانك يبقى أفتح.",
      description: "لو عايز لون سنانك يبقى أفتح.",
      what: [
        "تبييض الليزر بيتم في جلسة في العيادة، وبيفتح لون الأسنان عن طريق مادة تبييض بتتفعل بالليزر.",
        "النتيجة بتختلف من شخص للتاني حسب لون السنة وسبب الاصفرار.",
      ],
      suits: [
        "اصفرار في لون الأسنان.",
        "بقع خارجية من القهوة أو الشاي أو التدخين.",
      ],
      visit: [
        "كشف، وتنظيف الجير قبل التبييض لو محتاج.",
        "جلسة التبييض، وبعدها تعليمات الأكل والشرب في أول كام يوم.",
      ],
      metaTitle: "تبييض أسنان بالليزر في حلوان",
      metaDescription:
        "تبييض أسنان بالليزر في حدائق حلوان. جلسة في العيادة بعد كشف وتنظيف، احجز على واتساب.",
    },
    {
      slug: "tanzeef",
      icon: "cleaning",
      title: "تنظيف الجير والتلميع",
      summary: "بنشيل الجير ونلمّع سنانك.",
      description: "بنشيل الجير ونلمّع سنانك.",
      what: [
        "تنظيف الجير بيشيل الترسبات الجيرية والبلاك من على الأسنان وتحت اللثة، وبعده تلميع لسطح السنة.",
        "الجلسة بتساعد على صحة اللثة، وبتتعمل كمان قبل التبييض أو التقويم.",
      ],
      suits: [
        "جير متراكم أو لثة بتنزف.",
        "رائحة نفس مستمرة.",
        "متابعة دورية كل فترة.",
      ],
      visit: [
        "كشف سريع وتحديد كمية الجير.",
        "جلسة تنظيف وتلميع، وبعدها نصايح للعناية في البيت.",
      ],
      metaTitle: "تنظيف جير وتلميع أسنان في حلوان",
      metaDescription:
        "تنظيف الجير وتلميع الأسنان في حدائق حلوان. جلسة في العيادة مع نصايح للعناية، احجز على واتساب.",
    },
    {
      slug: "tarkeeb",
      icon: "implant",
      title: "تركيبات للأسنان المكسورة والمفقودة",
      summary: "تعويض للسنة اللي اتكسرت أو اللي مش موجودة.",
      description: "تعويض للسنة اللي اتكسرت أو اللي مش موجودة.",
      what: [
        "لما سنة تتكسر أو تتشال، التركيبات بتعوّضها عشان الإطباق والمضغ يرجعوا طبيعيين وشكل الابتسامة يتحسن.",
        "نوع التركيبة بيتحدد بعد الكشف والأشعة، على حسب حالة السنة واللثة.",
      ],
      suits: [
        "سنة مفقودة أو مخلوعة.",
        "سنة مكسورة مش ممكن تتصلح بحشو.",
        "فراغ واضح في الأسنان.",
      ],
      visit: [
        "كشف وأشعة لتقييم السنة واللثة.",
        "خطة علاج وتحديد نوع التركيبة، وبعدها مواعيد التنفيذ.",
      ],
      metaTitle: "تركيبات أسنان للأسنان المكسورة والمفقودة في حلوان",
      metaDescription:
        "تركيبات للأسنان المكسورة والمفقودة في حدائق حلوان. كشف وأشعة وخطة علاج، احجز على واتساب.",
    },
  ],
};

/** صورة المشاركة الموحّدة لكل الصفحات (1200×630) */
export const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: clinic.name,
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const whatsappHref = (c: Clinic = clinic) =>
  `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(c.bookingMessage)}`;

export const mapsHref = (c: Clinic = clinic) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    [c.name, c.address.street, c.address.area, c.city].join(" "),
  )}`;

export const formatTime = (time: string) => {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);
  const suffix = h < 12 ? "ص" : "م";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const fullAddress = (c: Clinic = clinic) =>
  `${c.address.street}، ${c.address.landmark}، ${c.address.building}، ${c.address.area}، ${c.address.city} ${c.address.postalCode}`;

export const getService = (slug: string) =>
  clinic.services.find((service) => service.slug === slug);

export const openDaysLabel = (c: Clinic = clinic) => {
  const open = c.hours.filter((row) => !row.closed);
  if (!open.length) return "";
  const first = open[0];
  const last = open[open.length - 1];
  return `${first.day} لـ ${last.day}، من ${formatTime(first.opens)} لـ ${formatTime(last.closes)}`;
};
