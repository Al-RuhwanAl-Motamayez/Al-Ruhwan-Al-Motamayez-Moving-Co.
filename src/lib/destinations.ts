export type Lang = 'ar' | 'en';

export interface Dest {
  slug: string;
  nameEn: string;
  nameAr: string;
  kind: 'city' | 'country';
  /** Arabic name used mid-sentence where grammar differs */
  nameArGen?: string;
}

export const DESTINATIONS: Dest[] = [
  { slug: 'dammam', nameEn: 'Dammam', nameAr: 'الدمام', kind: 'city' },
  { slug: 'khobar', nameEn: 'Khobar', nameAr: 'الخبر', kind: 'city' },
  { slug: 'dhahran', nameEn: 'Dhahran', nameAr: 'الظهران', kind: 'city' },
  { slug: 'qatif', nameEn: 'Qatif', nameAr: 'القطيف', kind: 'city' },
  { slug: 'jubail', nameEn: 'Jubail', nameAr: 'الجبيل', kind: 'city' },
  { slug: 'al-ahsa', nameEn: 'Al-Ahsa', nameAr: 'الأحساء', kind: 'city' },
  { slug: 'hafar-al-batin', nameEn: 'Hafar Al-Batin', nameAr: 'حفر الباطن', kind: 'city' },
  { slug: 'riyadh', nameEn: 'Riyadh', nameAr: 'الرياض', kind: 'city' },
  { slug: 'jeddah', nameEn: 'Jeddah', nameAr: 'جدة', kind: 'city' },
  { slug: 'makkah', nameEn: 'Makkah', nameAr: 'مكة المكرمة', kind: 'city' },
  { slug: 'madinah', nameEn: 'Madinah', nameAr: 'المدينة المنورة', kind: 'city' },
  { slug: 'taif', nameEn: 'Taif', nameAr: 'الطائف', kind: 'city' },
  { slug: 'yanbu', nameEn: 'Yanbu', nameAr: 'ينبع', kind: 'city' },
  { slug: 'tabuk', nameEn: 'Tabuk', nameAr: 'تبوك', kind: 'city' },
  { slug: 'buraidah', nameEn: 'Buraidah', nameAr: 'بريدة', kind: 'city' },
  { slug: 'hail', nameEn: 'Hail', nameAr: 'حائل', kind: 'city' },
  { slug: 'abha', nameEn: 'Abha', nameAr: 'أبها', kind: 'city' },
  { slug: 'khamis-mushait', nameEn: 'Khamis Mushait', nameAr: 'خميس مشيط', kind: 'city' },
  { slug: 'jazan', nameEn: 'Jazan', nameAr: 'جازان', kind: 'city' },
  { slug: 'najran', nameEn: 'Najran', nameAr: 'نجران', kind: 'city' },
  { slug: 'al-baha', nameEn: 'Al-Baha', nameAr: 'الباحة', kind: 'city' },
  { slug: 'sakaka', nameEn: 'Sakaka', nameAr: 'سكاكا', kind: 'city' },
  { slug: 'arar', nameEn: 'Arar', nameAr: 'عرعر', kind: 'city' },
  { slug: 'bahrain', nameEn: 'Bahrain', nameAr: 'البحرين', kind: 'country' },
  { slug: 'qatar', nameEn: 'Qatar', nameAr: 'قطر', kind: 'country' },
  { slug: 'uae', nameEn: 'UAE', nameAr: 'الإمارات', kind: 'country' },
  { slug: 'kuwait', nameEn: 'Kuwait', nameAr: 'الكويت', kind: 'country' },
  { slug: 'oman', nameEn: 'Oman', nameAr: 'عُمان', kind: 'country' },
  { slug: 'jordan', nameEn: 'Jordan', nameAr: 'الأردن', kind: 'country' },
];

export const destBySlug = (slug: string) => DESTINATIONS.find((d) => d.slug === slug)!;

export interface RouteCopy {
  title: string;
  description: string;
  h1: string;
  sub: string;
  intro: string[];
  faq: { q: string; a: string }[];
  hubLabel: string;
  otherLabel: string;
  cta: string;
}

const pick = <T,>(arr: T[], i: number) => arr[i % arr.length];

export function routeCopy(lang: Lang, dest: Dest): RouteCopy {
  const i = DESTINATIONS.indexOf(dest);
  const name = lang === 'ar' ? dest.nameAr : dest.nameEn;
  const isDammam = dest.slug === 'dammam';
  const isCountry = dest.kind === 'country';

  if (lang === 'en') {
    const where = isDammam ? 'in Dammam' : `to ${name}`;
    const h1 = isDammam
      ? 'Furniture Moving in Dammam'
      : isCountry
        ? `Furniture Moving from Dammam to ${name}`
        : `Furniture Moving from Dammam to ${name}`;
    const intros = isDammam
      ? [
          `Al-Ruhwan Al-Motamayez is a furniture moving company headquartered in Dammam. We handle local moves within the city — from neighborhoods to compounds — with professional packing, careful transport and furniture assembly at your new home.`,
          `Moving within Dammam? Our team packs, transports and reassembles your furniture safely, any day of the week, 24 hours a day.`,
        ]
      : [
          `We move furniture from Dammam to ${name} — safely, quickly and professionally. Our crews pack your belongings, transport them in suitable vehicles, and assemble furniture at the destination on request.`,
          `Whether it is an apartment, villa or office, our team handles the full move from Dammam to ${name}: professional packing, furniture disassembly, transport, and reassembly at your new location.`,
          `Planning a move to ${name}? Al-Ruhwan Al-Motamayez provides complete furniture moving services from our Dammam base — local and intercity moves across Saudi Arabia, available 24/7.`,
        ];
    return {
      title: isDammam
        ? `Furniture Movers in Dammam | Al-Ruhwan Al-Motamayez`
        : `Moving from Dammam to ${name} | Furniture Movers`,
      description: isDammam
        ? `Professional furniture moving in Dammam — packing, transport and assembly within the city. Call or WhatsApp 055 246 6534 for a free quote.`
        : `Furniture moving from Dammam to ${name}. Professional packing, safe transport and furniture assembly. Available 24/7. Call 055 246 6534.`,
      h1,
      sub: isDammam
        ? 'Local furniture moving within Dammam — packing, transport and assembly, available 24/7.'
        : `Complete furniture moving services from Dammam ${where}. Packing, transport and assembly — available around the clock.`,
      intro: [pick(intros, i), pick(intros, i + 1)],
      faq: isDammam
        ? [
            { q: `How much does moving within ${name} cost?`, a: `Cost depends on the size of your shipment and services needed. Contact us on 055 246 6534 or WhatsApp for a free, clear quote.` },
            { q: 'Do you pack and assemble furniture?', a: 'Yes — we offer professional packing and furniture disassembly/assembly at both ends of the move.' },
            { q: 'Are you available today?', a: 'Yes, we operate 24/7 including weekends. Book any time that suits you.' },
          ]
        : [
            { q: `How long does moving from Dammam to ${name} take?`, a: `Timing depends on the distance and shipment size. Contact us for a schedule and free quote for your move to ${name}.` },
            { q: `Do you provide packing for moves to ${name}?`, a: `Yes. We pack your furniture professionally, transport it safely, and can assemble it at your destination in ${name}.` },
            { q: `Is moving to ${name} available on weekends?`, a: `Yes — we operate 24/7, including weekends and holidays, for moves to ${name} and all Saudi cities.` },
          ],
      hubLabel: 'All moving routes',
      otherLabel: 'Other destinations',
      cta: 'Get a Free Quote',
    };
  }

  // Arabic
  const isLocal = isDammam;
  const h1 = isLocal
    ? 'نقل عفش في الدمام'
    : isCountry
      ? `نقل عفش من الدمام إلى ${name}`
      : `نقل عفش من الدمام إلى ${name}`;
  const intros = isLocal
    ? [
        `الرِّهوان المتميز شركة نقل عفش مقرها الدمام. ننفذ نقل العفش داخل المدينة — من الأحياء إلى الكمبوندات — بتغليف احترافي ونقل آمن وفك وتركيب في منزلك الجديد.`,
        `تنتقل داخل الدمام؟ فريقنا يغلف أثاثك وينقله بأمان ويعيد تركيبه في موقعك الجديد — في أي وقت، على مدار الساعة.`,
      ]
    : [
        `ننقل العفش من الدمام إلى ${name} — بأمان وسرعة واحترافية. يغلف فريقنا أغراضك، وينقلها بمركبات مناسبة، ويعيد تركيب الأثاث في الوجهة عند الطلب.`,
        `سواء كانت شقة أو فيلا أو مكتب، يتولى فريقنا النقل كاملاً من الدمام إلى ${name}: تغليف احترافي، فك أثاث، نقل، وإعادة تركيب في موقعك الجديد.`,
        `تخطط للانتقال إلى ${name}؟ تقدم الرِّهوان المتميز خدمات نقل عفش متكاملة من مقرنا في الدمام — نقل محلي وبين المدن في جميع أنحاء السعودية، على مدار الساعة.`,
      ];
  return {
    title: isLocal
      ? `نقل عفش في الدمام | شركة الرهوان المتميز`
      : `نقل عفش من الدمام إلى ${name} | شركة نقل عفش`,
    description: isLocal
      ? `نقل عفش احترافي داخل الدمام — تغليف ونقل وفك وتركيب. اتصل أو راسل واتساب 055 246 6534 لعرض سعر مجاني.`
      : `نقل عفش من الدمام إلى ${name}. تغليف احترافي ونقل آمن وفك وتركيب. متاحون 24/7. اتصل 055 246 6534.`,
    h1,
    sub: isLocal
      ? 'خدمة نقل عفش داخل الدمام — تغليف ونقل وفك وتركيب، على مدار الساعة.'
      : `خدمات نقل عفش متكاملة من الدمام إلى ${name}. تغليف ونقل وفك وتركيب — على مدار الساعة.`,
    intro: [pick(intros, i), pick(intros, i + 1)],
    faq: isLocal
      ? [
          { q: `كم تكلفة نقل العفش داخل ${name}؟`, a: `تعتمد التكلفة على حجم الشحنة والخدمات المطلوبة. تواصل معنا على 055 246 6534 أو واتساب لعرض سعر مجاني واضح.` },
          { q: 'هل توفرون التغليف وفك وتركيب الأثاث؟', a: 'نعم — نقدم تغليفاً احترافياً وخدمة فك وتركيب الأثاث في طرفي النقل.' },
          { q: 'هل أنتم متاحون اليوم؟', a: 'نعم، نعمل على مدار 24 ساعة بما في ذلك عطلات نهاية الأسبوع. احجز في أي وقت يناسبك.' },
        ]
      : [
          { q: `كم تستغرق مدة نقل العفش من الدمام إلى ${name}؟`, a: `تعتمد المدة على المسافة وحجم الشحنة. تواصل معنا لمعرفة الجدول الزمني وعرض سعر مجاني لنقلك إلى ${name}.` },
          { q: `هل توفرون التغليف للنقل إلى ${name}؟`, a: `نعم. نغلف أثاثك باحترافية وننقله بأمان، ويمكننا إعادة تركيبه في وجهتك بـ${name} عند الطلب.` },
          { q: `هل النقل إلى ${name} متاح في عطلة نهاية الأسبوع؟`, a: `نعم — نعمل على مدار 24 ساعة، بما في ذلك عطلات نهاية الأسبوع والأعياد، للنقل إلى ${name} وجميع مدن السعودية.` },
        ],
    hubLabel: 'جميع مسارات النقل',
    otherLabel: 'وجهات أخرى',
    cta: 'اطلب عرض سعر مجاني',
  };
}
