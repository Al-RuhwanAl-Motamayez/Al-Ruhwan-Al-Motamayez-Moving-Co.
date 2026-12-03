export type Lang = 'ar' | 'en';

export interface ServiceSection {
  h2: string;
  body: string[];
  list?: string[];
}

export interface ServiceCopy {
  slug: string;
  title: string;
  description: string;
  h1: string;
  sub: string;
  intro: string[];
  sections: ServiceSection[];
  faqs: { q: string; a: string }[];
  related: { label: string; path: string }[];
  cta: string;
}

const phone = '055 246 6534';

export const servicePages: Record<string, { ar: ServiceCopy; en: ServiceCopy }> = {
  'furniture-moving': {
    ar: {
      slug: 'furniture-moving',
      title: 'نقل اثاث | خدمة نقل عفش وفك وتركيب الأثاث',
      description: 'خدمة نقل اثاث احترافية في الدمام: تغليف، فك، نقل، وإعادة تركيب للأثاث والغرف والمطابخ. اطلب عرض سعر مجاني عبر واتساب.',
      h1: 'خدمة نقل الاثاث والغرف والمطابخ',
      sub: 'نقل اثاث آمن من غرفة النوم والمجالس إلى المطابخ والمكاتب — بتغليف احترافي وفك وتركيب عند الطلب.',
      intro: [
        'نقل الاثاث ليس مجرد رفع قطعة من مكان إلى آخر؛ هو عملية تحتاج تخطيطاً، تغليفاً مناسباً، وفريقاً يعرف كيف يتعامل مع الخشب والزجاج والمفروشات. في الرهوان المتميز نقدم خدمة نقل اثاث واضحة من البداية: تفحص الفريق الأثاث قبل النقل، يحدد ما يحتاج فكاً وما يمكن نقله كما هو، ثم يغلف القطع الحساسة ويحمّلها بأمان.',
        'خدمتنا مناسبة لشقق الدمام والخبر والجبيل والأحساء، وللمنازل التي تحتاج نقل غرفة نوم فقط أو نقلة كاملة للفيلا. إذا كان لديك كنب كبير، طاولة طعام، دولاب ملابس، أو أجهزة مثل الثلاجة والغسالة، نرتب كل شيء قبل موعد النقل حتى لا تضطر لتأجيل القرار أو الاستعجال يوم التنفيذ.',
      ],
      sections: [
        {
          h2: 'كيف نغلف وننقل الاثاث بأمان',
          body: [
            'نبدأ بفرز القطع: ما يتحمل النقل المباشر، وما يحتاج فكاً كاملاً، وما يستحق تغليفاً إضافياً. للكنب والكراسي نستخدم أغطية وأفلام حماية، وللخزائن والطاولات نربط الأجزاء المتحركة ونحمي الزوايا من الخدوش. القطع الزجاجية والأباجورات تُفصل عن بعضها وتوضع في صناديق مبطنة.',
            'خلال التحميل نوزع الأثقال على المركبة بشكل متوازن، ونثبّت القطع الطويلة حتى لا تنزلق أو تضغط على غيرها. في الوجهة نعيد ترتيب القطع غرفةً غرفة إذا طلبت، ونركب الأثاث المفكوك بعد تفريغ المساحة.',
          ],
          list: ['فرز الأثاث حسب الحجم والحساسية', 'تغليف وكراتين للمطابخ والغرف', 'حماية الزوايا والأبواب والنوافذ', 'تحميل وتفريغ منظم في الموقع الجديد'],
        },
        {
          h2: 'متى تحتاج خدمة فك وتركيب مع نقل الاثاث',
          body: [
            'إذا كان السرير أو الدولاب أو طاولة الطعام غير قابلة للتفكيك، قد تكون عملية النقل أعقد من اللازم. فريقنا يفك الأثاث إلى أجزاء آمنة، يوسم كل قطعة إن لزم، ثم يعيد تركيبها في الغرفة الجديدة بنفس الإحكام أو أفضل.',
            'هذه الخدمة مفيدة أيضاً عندما يكون المدخل ضيقاً، أو عندما تحتاج تأجيل التركيب ليوم آخر، أو عندما تريد نقل أثاث شقة مفروشة بسرعة ثم ترتيبها لاحقاً.',
          ],
        },
        {
          h2: 'نقل الاثاث داخل الدمام والخبر',
          body: [
            'في الدمام والدمام القريبة مثل الخبر، تكون مسافات النقل داخل المدينة مختلفة حسب الحي والازدحام. لذلك نراجع نقطة الانطلاق والوصول، وجود المصعد، وعرض البوابة، ثم نحدد عدد العمال والمركبة المناسبين. نقلة غرفة نوم داخل نفس الحي أسرع من نقل شقة كاملة بين الأحياء البعيدة.',
            'إذا كنت تنتقل من شقة مفروشة في الدمام إلى بيت في الخبر أو العكس، ننسق موعداً واضحاً ونرسل تأكيداً قبل التحميل، لأن تنسيق المباني والمديرين يختلف من مكان لآخر.',
          ],
        },
        {
          h2: 'نطاق خدمة نقل الاثاث',
          body: [
            'تشمل خدمة نقل الاثاث غرف النوم والصالونات والمطابخ والخزائن والطاولات والكراسي والكنب والأجهزة المنزلية الكبيرة مثل الثلاجة وغسالة الأطباق وأجهزة التكيين. ننقل أيضاً أثاث المكاتب مثل المكاتب والكراسي المكتبية والخزائن الملفات عند الطلب.',
            'قبل الموعد نطلب منك قائمة مختصرة بالأثاث أو صوراً للغرف حتى نحدد عدد العمال والمركبة المناسبة. إذا كان الأثاث قديماً أو ذا قيمة مادية أو معنوية، نغلفه بحماية إضافية ونفصله عن القطع العادية أثناء التحميل.',
            'خدمة الفك والتركيب اختيارية: يمكنك طلب فك الأثاث قبل النقل وإعادة تركيبه في الموقع الجديد، أو الاكتفاء بالتغليف والنقل إذا كنت تفضل التركيب لاحقاً. نفس الشيء ينطبق على الأجهزة التي تحتاج فصلاً وإعادة توصيل.',
            'نخدم جميع مناطق الدمام والخبر والجبيل والأحساء والرياض وجدة ومكة، وكذلك النقل بين هذه المدن. إذا كان عنوانك في مدينة غير مذكورة، تواصل معنا وسنؤكد التغطية والوقت المناسب.',
            'خدمة نقل الاثاث مناسبة أيضاً للانتقالات الصغيرة مثل نقل غرفة واحدة أو صالون فقط، وليس فقط للنقل الكامل للمنزل. هذا يوفر عليك الكلفة ويجعل العملية أسرع.',
          ],
          list: ['نقل غرف نوم وصالونات ومطابخ كاملة', 'نقل خزائن وطاولات وأثاث طويل', 'فك وتركيب الأثاث عند الطلب', 'تغليف وحماية للأثاث والأجهزة'],
        },
      ],
      faqs: [
        { q: 'كم تكلفة نقل الاثاث داخل الدمام؟', a: `تعتمد التكلفة على عدد الغرف، حجم الأثاث، وهل تحتاج فكاً وتركيباً أم لا. تواصل معنا على ${phone} أو واتساب لإرسال صور أو وصف للقطع وسنرد بعرض سعر واضح.` },
        { q: 'هل تنقلون غرفة نوم واحدة فقط؟', a: 'نعم. يمكننا نقل غرفة النوم أو الصالون فقط بدلاً من نقلة كاملة، مع تغليف الأغراض الصغيرة وترتيب الأثاث في الغرفة الجديدة.' },
        { q: 'هل تغلفون الأثاث قبل النقل؟', a: 'نعم. نغلف القطع الحساسة ونستخدم أغطية لحماية الكنب والستائر، ونفصل الأدراج والأبواب المتحركة عند الحاجة.' },
        { q: 'هل يمكن إعادة تركيب الأثاث بعد الوصول؟', a: 'بالتأكيد. إذا طلبت، يقوم فريقنا بفك الأثاث قبل النقل وإعادة تركيبه في الموقع الجديد داخل نفس الموعد أو في زيارة لاحقة.' },
        { q: 'ماذا يحدث إذا كان المدخل ضيقاً أو لا يوجد مصعد؟', a: 'نراجع أبعاد الأثاث والمدخل والسلالم مسبقاً، ونقترح تفكيك القطع الكبيرة أو استخدام طرق تحميل بديلة حتى تتم العملية بأمان.' },
      ],
      related: [
        { label: 'نقل عفش بالدمام', path: '/moving-to/dammam/' },
        { label: 'نقل عفش بالخبر', path: '/moving-to/khobar/' },
        { label: 'كراتين ونقل عفش', path: '/services/packing-boxes/' },
      ],
      cta: 'اطلب عرض سعر لنقل الاثاث',
    },
    en: {
      slug: 'furniture-moving',
      title: 'Furniture Moving Service | Packing, Transport & Assembly',
      description: 'Professional furniture moving in Dammam: safe packing, transport and reassembly for rooms, living rooms, kitchens and offices. Get a free quote.',
      h1: 'Furniture moving, packing and assembly service',
      sub: 'Move bedrooms, majlis sets, kitchens and offices safely with professional wrapping, loading and reassembly on request.',
      intro: [
        'Moving furniture is more than carrying items from one room to another. It needs planning, the right wrapping, and a crew that knows how to handle wood, glass and upholstery. Al-Ruhwan Al-Motamayez provides a clear furniture moving service: we inspect the items before the move, decide what can be moved as-is and what should be dismantled, then protect and load everything safely.',
        'The service suits apartments in Dammam, Khobar, Jubail and Al-Ahsa, as well as homes that need only one bedroom moved or a full villa relocation. Whether it is a large sofa, dining table, wardrobe, or appliances such as a refrigerator and washing machine, we arrange the details before moving day so you are not left deciding under pressure.',
      ],
      sections: [
        {
          h2: 'How we pack and move furniture safely',
          body: [
            'We start by sorting pieces: what can be transported directly, what needs full dismantling, and what deserves extra wrapping. Sofas and chairs are covered and wrapped, while wardrobes and tables have moving parts secured and corners protected from scratches. Glass items and lamps are separated and packed in padded boxes.',
            'During loading we balance weight across the vehicle and secure long pieces so they do not slide or press against other items. At the destination we place pieces room by room if requested, then assemble dismantled furniture after the space is cleared.',
          ],
          list: ['Sorting furniture by size and sensitivity', 'Wrapping and crates for kitchens and bedrooms', 'Protecting corners, doors and glass', 'Organized loading and unloading on site'],
        },
        {
          h2: 'When dismantling and assembly are needed',
          body: [
            'If a bed, wardrobe or dining table cannot be dismantled safely, the move becomes more complicated. Our team takes furniture apart into safe sections, labels pieces when needed, then reassembles them in the new room with the same or better finish.',
            'This is useful when the entrance is narrow, when you want assembly delayed to another day, or when you need a furnished apartment moved quickly and arranged later.',
          ],
        },
        {
          h2: 'Furniture moves in Dammam and Khobar',
          body: [
            'In Dammam and nearby Khobar, moving distances vary by district and traffic. We review pickup and delivery points, elevator access, gate width, then choose the right number of workers and vehicle. Moving one bedroom within the same area is faster than relocating a full apartment across distant districts.',
            'If you are moving from a furnished apartment in Dammam to a house in Khobar, or the reverse, we set a clear time and send confirmation before loading because building rules and manager approvals differ.',
          ],
        },
        {
          h2: 'Furniture moving service scope',
          body: [
            'The furniture moving service covers bedrooms, majlis sets, kitchens, wardrobes, tables, chairs, sofas and large appliances such as refrigerators, dishwashers and air conditioners. We also move office furniture such as desks, office chairs and filing cabinets on request.',
            'Before the appointment we ask for a short item list or room photos so we can determine the right number of workers and vehicle. If furniture is old or has material or sentimental value, we wrap it with extra protection and separate it from regular pieces during loading.',
            'Dismantling and assembly is optional: you can request furniture to be taken apart before transport and reassembled at the new location, or just packed and moved if you prefer to assemble later. The same applies to appliances that need disconnection and reconnection.',
            'We serve all areas of Dammam, Khobar, Jubail, Al-Ahsa, Riyadh, Jeddah and Makkah, as well as moves between these cities. If your address is in an unlisted city, contact us and we will confirm coverage and suitable timing.',
            'The furniture moving service is also suitable for small relocations such as moving only one bedroom or a living room, not just full-home moves. This saves you cost and makes the process faster.',
          ],
          list: ['Moving full bedrooms, majlis sets and kitchens', 'Moving wardrobes, tables and long furniture', 'Dismantling and assembly on request', 'Wrapping and protection for furniture and appliances'],
        },
      ],
      faqs: [
        { q: 'How much does furniture moving cost in Dammam?', a: `Cost depends on the number of rooms, furniture size, and whether dismantling and assembly are needed. Contact us on ${phone} or WhatsApp with photos or a short description and we will reply with a clear quote.` },
        { q: 'Can you move only one bedroom?', a: 'Yes. We can move a single bedroom or living room instead of a full home, including wrapping small items and arranging furniture in the new room.' },
        { q: 'Do you wrap furniture before transport?', a: 'Yes. We wrap sensitive pieces, use covers for sofas and curtains, and secure drawers and doors when needed.' },
        { q: 'Can you reassemble furniture after arrival?', a: 'Absolutely. If requested, our crew dismantles furniture before the move and reassembles it at the new location in the same visit or a later one.' },
        { q: 'What if the entrance is narrow or there is no elevator?', a: 'We review furniture dimensions, entrances and stairs in advance, then suggest dismantling large pieces or using alternative loading methods so the job is done safely.' },
      ],
      related: [
        { label: 'Furniture moving in Dammam', path: '/moving-to/dammam/' },
        { label: 'Furniture moving in Khobar', path: '/moving-to/khobar/' },
        { label: 'Packing boxes & crates', path: '/services/packing-boxes/' },
      ],
      cta: 'Get a furniture moving quote',
    },
  },
  'packing-boxes': {
    ar: {
      slug: 'packing-boxes',
      title: 'كراتين نقل عفش | تغليف وصناديق نقل احترافية',
      description: 'كراتين نقل عفش وتغليف احترافي: صناديق بأحجام مختلفة، مواد حماية، وتغليف للمطبخ والغرف والأجهزة. اطلب خدمة التغليف.',
      h1: 'كراتين وتغليف نقل العفش',
      sub: 'صناديق ومواد تغليف لحماية الأطباق، الكتب، الأواني، الأجهزة، وقطع الأثاث الحساسة أثناء النقل.',
      intro: [
        'أكثر الأضرار في نقلة العفش تحدث داخل الكراتين السيئة أو في الأغراض غير المغلفة. لذلك نوفر خدمة كراتين نقل عفش بمستويات تغليف تناسب نوع الشحنة: من تغليف المطبخ والأطباق إلى حماية الأجهزة الإلكترونية والقطع الزجاجية.',
        'إذا كنت تنتقل من الدمام إلى الخبر أو الجبيل أو الأحساء، أو حتى داخل نفس الحي، يمكننا تجهيز الكراتين قبل موعد النقل، أو الوصول مع فريق التغليف في يوم التنفيذ ليتم الفرز والتعبئة بشكل منظم.',
      ],
      sections: [
        {
          h2: 'أنواع الكراتين المستخدمة في نقل العفش',
          body: [
            'نستخدم صناديق صغيرة للكتب والأدوات، وصناديق متوسطة للأواني والمونة، وصناديق كبيرة للملابس والفراش والقطع الخفيفة. للقطع الطويلة أو القابلة للكسر نوفر تغليفاً إضافياً بالأفلام والبطانة بدلاً من الاكتفاء بصندوق عادي.',
            'كل صندوق يُوسم بمحتوياته إذا كان النقل متعدد الغرف، حتى يسهل التفريغ في الموقع الجديد دون فتح كل الكراتين.',
          ],
          list: ['صناديق صغيرة للكتب والإكسسوارات', 'صناديق متوسطة للمطبخ والمواد الغذائية', 'صناديق كبيرة للملابس والفراش', 'تغليف خاص للأجهزة والزجاج'],
        },
        {
          h2: 'متى تستفيد من خدمة التغليف الكامل',
          body: [
            'خدمة التغليف مفيدة إذا كان لديك وقت محدود، أو إذا كانت الشقة تحتوي على أطباق زجاجية وأجهزة حساسة، أو إذا كنت تنتقل مسافة طويلة وتريد تقليل المخاطر. كما تفيد عند نقل مكاتب ومخازن تحتاج ترتيباً دقيقاً للأوراق والمعدات.',
            'يمكنك أيضاً طلب تغليف جزئي: مثلاً نغلف المطبخ والغرف فقط وتترك الأثاث الكبير للفريق ليغلفه بأغلفة قماشية.',
          ],
        },
        {
          h2: 'نصائح قبل التعبئة لتقليل التكلفة',
          body: [
            'فرغ الأدراج والأبواب القابلة للإزالة إن أمكن، واحتفظ بالأغراض الثمينة معك بدلاً من وضعها في شاحنة النقل. استخدم أغطية للأثاث الذي لا يتحمل الرفع المباشر، ولا تضع الأواني الثقيلة في صناديق كبيرة جداً.',
            'إذا لم تكن متأكداً من حجم الشحنة، أرسل لنا قائمة بالأغراض أو صوراً للغرف وسنقترح عدد الكراتين المناسبين.',
          ],
        },
        {
          h2: 'خدمة التغليف داخل المنزل',
          body: [
            'يمكن لفريق التغليف الوصول قبل موعد النقل بساعة أو أكثر، والبدء بتجهيز المطبخ والغرف مباشرة. نستخدم مواد تغليف مناسبة لكل نوع: ورق واقي للأواني، أغطية للأقمشة، وأفلام تثبيت للأبواب والأدراج القابلة للحركة.',
            'بعد التعبئة نوسم كل صندوق باسم الغرفة أو المحتوى إذا كانت الشحنة كبيرة، حتى يسهل التفريغ في الموقع الجديد دون فتح كل الكراتين. هذا يوفر وقتاً ويقلل الفوضى في يوم التسليم.',
            'إذا كان لديك أغراض حساسة مثل الأجهزة الإلكترونية أو القطع الزجاجية الثمينة، نطلب منك فصلها في مكان واضح قبل وصول الفريق حتى نخصص لها تغليفاً خاصاً.',
            'خدمة الكراتين والتغليف متاحة أيضاً بدون نقل كامل: إذا كنت تحتاج فقط تجهيز شحنتك قبل موعد نقل آخر، يمكننا الوصول وتغليف الأغراض ثم المغادرة. هذا مفيد عندما يكون لديك ناقل آخر أو عندما تريد تجهيز المنزل قبل البيع أو الإيجار.',
            'نستخدم مواد تغليف آمنة على الأثاث: أغطية قماشية للأقمشة، أفلام بلاستيكية للأبواب والأدراج، وورق مقوى للأسطح الخشبية. لا نستخدم مواد قد تترك أثراً أو رائحة على الأثاث الفاخر.',
            'إذا كنت تنتقل مسافة طويلة بين المدن، نوصي بالتغليف الكامل للأغراض الحساسة لأن الطريق الطويل يزيد من خطر الصدمات والاهتزاز مقارنة بالنقل داخل نفس الحي.',
            'خدمة الكراتين والتغليف متاحة على مدار الساعة لجميع المدن التي نخدمها، وننسق المواعيد حسب راحتك ودون أي التزام مسبق.',
          ],
          list: ['تغليف المطبخ والأواني والزجاج', 'تجهيز الأثاث القابل للفك قبل النقل', 'توسيم الكراتين حسب الغرفة', 'حماية الأجهزة والإكسسوارات الحساسة'],
        },
        {
          h2: 'أخطاء التغليف التي نتجنبها',
          body: [
            'من أكثر الأخطاء شيوعاً وضع الأطباق الثقيلة في صناديق كبيرة دون بطانة، أو ترك الأدراج مفتوحة داخل الخزانة فتتعرض للضغط. نحن نتجنب هذه الأخطاء بتقسيم الشحنة إلى صناديق مناسبة الحجم، وتثبيت كل قطعة قبل الإغلاق.',
            'خطأ آخر هو عدم فصل الأسلاك والأجهزة عن بعضها، مما يسبب تلفاً للملحقات أو الأجهزة نفسها. لذلك نفصل كل جهاز عن ملحقاته ونوسمها قبل وضعها في الصندوق.',
            'أخيراً، لا نستخدم صناديق تالفة أو ضعيفة حتى لو كانت متوفرة. جودة الكرتون والبطانة تحدد مدى حماية الأغراض أثناء النقل لمسافات طويلة بين المدن.',
          ],
        },
      ],
      faqs: [
        { q: 'هل توفرون كراتين فقط أم خدمة تغليف كاملة؟', a: 'نوفر الاثنين: كراتين بنماذج مختلفة، أو فريق تغليف يقوم بالتعبئة والتوسيم داخل منزلك قبل النقل.' },
        { q: 'هل الكراتين مناسبة للأطباق والزجاج؟', a: 'نعم، نستخدم صناديق مبطنة وأوراق حماية للأطباق والكؤوس والزجاجيات لتقليل الكسر أثناء النقل.' },
        { q: 'كم عدد الكراتين التي أحتاجها؟', a: 'يعتمد على حجم الشقة وعدد الأغراض. أرسل لنا وصفاً مختصراً وسنرشح لك العدد المناسب بدون التزام.' },
        { q: 'هل يمكنني شراء كراتين بدون نقل؟', a: 'إذا كنت تحتاج كراتين فقط، تواصل معنا وسنرتب التوصيل المتاح حسب مدينتك.' },
        { q: 'هل تغلفون الأجهزة الإلكترونية؟', a: 'نعم، نفصل الأجهزة ونعزل الأسلاك والملحقات ونغلفها بمواد مانعة للصدمات والرطوبة عند الحاجة.' },
      ],
      related: [
        { label: 'نقل اثاث', path: '/services/furniture-moving/' },
        { label: 'سيارات نقل العفش', path: '/services/moving-trucks/' },
        { label: 'نقل عفش بالدمام', path: '/moving-to/dammam/' },
      ],
      cta: 'اطلب خدمة الكراتين والتغليف',
    },
    en: {
      slug: 'packing-boxes',
      title: 'Packing Boxes for Moving | Crates & Furniture Wrapping',
      description: 'Moving boxes and professional packing for furniture moves in Dammam. Box sizes, packing materials and kitchen/appliance protection. Get a quote.',
      h1: 'Moving crates and professional packing',
      sub: 'Boxes and packing materials to protect dishes, books, appliances and sensitive furniture during transport.',
      intro: [
        'Most moving damage happens inside weak boxes or around unwrapped items. We provide moving crate and packing services matched to the shipment: from kitchen dishes and pantry items to electronics and fragile furniture pieces.',
        'Whether you are moving from Dammam to Khobar, Jubail or Al-Ahsa, or only within the same neighborhood, we can prepare boxes before moving day or send a packing crew on execution day for organized sorting and sealing.',
      ],
      sections: [
        {
          h2: 'Types of boxes used for furniture moving',
          body: [
            'We use small boxes for books and tools, medium boxes for dishes and pantry items, and large boxes for clothes, bedding and light goods. Long or breakable pieces get extra film and padding instead of relying on a standard box.',
            'Each box is labeled by room when the move covers multiple areas, so unloading at the new location is faster and you do not need to open every carton.',
          ],
          list: ['Small boxes for books and accessories', 'Medium boxes for kitchen and food items', 'Large boxes for clothes and bedding', 'Special wrapping for appliances and glass'],
        },
        {
          h2: 'When full packing service is useful',
          body: [
            'Packing service is useful when you have limited time, when the apartment contains glassware and sensitive appliances, or when you are moving a long distance and want to reduce risk. It also helps offices and warehouses that need careful sorting of papers and equipment.',
            'You can also request partial packing: for example, we pack the kitchen and bedrooms while the crew wraps large furniture with fabric covers.',
          ],
        },
        {
          h2: 'Tips to reduce packing cost before moving',
          body: [
            'Empty drawers and removable doors when possible, and keep valuables with you instead of loading them into the truck. Use covers for furniture that cannot be lifted directly, and do not put heavy dishes in very large boxes.',
            'If you are unsure about shipment size, send us a list of items or photos of the rooms and we will suggest the right number of boxes.',
          ],
        },
        {
          h2: 'Packing service inside the home',
          body: [
            'A packing crew can arrive one hour or more before moving time and start preparing the kitchen and rooms directly. We use suitable packing materials for each type: protective paper for dishes, covers for fabrics, and securing film for moving doors and drawers.',
            'After packing, we label each box by room or content for large shipments, so unloading at the new location is easier without opening every carton. This saves time and reduces confusion on delivery day.',
            'If you have sensitive items such as electronics or valuable glass pieces, ask us to set them aside in a clear area before the crew arrives so we can give them special packing.',
            'The crates and packing service is also available without a full move: if you only need your shipment prepared before another moving date, we can arrive, pack the items and leave. This is useful when you have another carrier or want to prepare the home before selling or renting.',
            'We use furniture-safe packing materials: fabric covers for upholstery, plastic film for doors and drawers, and cardboard sheets for wooden surfaces. We do not use materials that could leave marks or odors on fine furniture.',
            'If you are moving a long distance between cities, we recommend full packing for sensitive items because the long road increases the risk of shocks and vibration compared to moving within the same neighborhood.',
            'The crates and packing service is available around the clock for all cities we serve, and we schedule times according to your convenience.',
          ],
          list: ['Packing kitchen dishes and glassware', 'Preparing dismantlable furniture before transport', 'Labeling boxes by room', 'Protecting sensitive devices and accessories'],
        },
        {
          h2: 'Packing mistakes we avoid',
          body: [
            'One of the most common mistakes is putting heavy dishes in large boxes without padding, or leaving drawers open inside wardrobes where they get pressed. We avoid these by splitting shipments into properly sized boxes and securing every piece before sealing.',
            'Another mistake is not separating cables and devices from each other, which can damage accessories or the devices themselves. We separate each device from its accessories and label them before boxing.',
            'Finally, we do not use damaged or weak boxes even if available. Cardboard and padding quality determine how well items are protected during long intercity moves.',
          ],
        },
      ],
      faqs: [
        { q: 'Do you provide only boxes or full packing service?', a: 'Both. We supply boxes in different sizes, or a packing crew can pack and label items inside your home before the move.' },
        { q: 'Are boxes suitable for dishes and glass?', a: 'Yes. We use padded boxes and protective paper for dishes, cups and glassware to reduce breakage during transport.' },
        { q: 'How many boxes will I need?', a: 'It depends on apartment size and item count. Send us a short description and we will recommend a number without commitment.' },
        { q: 'Can I buy boxes without moving?', a: 'If you only need boxes, contact us and we will arrange delivery according to your city.' },
        { q: 'Do you pack electronics?', a: 'Yes. We separate devices, isolate cables and accessories, and wrap them with shock- and moisture-resistant materials when needed.' },
      ],
      related: [
        { label: 'Furniture moving service', path: '/services/furniture-moving/' },
        { label: 'Moving trucks', path: '/services/moving-trucks/' },
        { label: 'Furniture moving in Dammam', path: '/moving-to/dammam/' },
      ],
      cta: 'Request packing boxes service',
    },
  },
  'moving-trucks': {
    ar: {
      slug: 'moving-trucks',
      title: 'سيارة نقل عفش | مركبات نقل مخصصة لحجم شحنتك',
      description: 'سيارات نقل عفش بمركبات مناسبة لحجم الشحنة: من الشقق الصغيرة إلى نقل المكاتب والفلل. تغليف، تحميل، ونقل آمن 24/7.',
      h1: 'سيارات نقل العفش والمركبات المناسبة',
      sub: 'نختار مركبة النقل حسب حجم شحنتك ومسافة الطريق، مع فريق تحميل وتغليف عند الطلب.',
      intro: [
        'اختيار سيارة نقل عفش المناسبة يغير كلفة النقل وسلامة الأغراض. مركبة صغيرة لشقة من غرفتين ليست مثل مركبة لنقل فيلا كاملة أو مكتب شركة. لذلك نراجع حجم الشحنة، عدد الأثاث الكبير، والأغراض المغلفة قبل تحديد المركبة والعمال.',
        'فريقنا يعمل في الدمام والخبر والجبيل والأحساء والرياض وجدة ومكة، وننسق النقل المحلي وبين المدن. إذا كانت الشحنة تحتاج رفعاً بالكرين بسبب الطوابق العالية أو الأثاث الثقيل، نضيف الخدمة ضمن نفس التخطيط.',
      ],
      sections: [
        {
          h2: 'كيف نحدد المركبة المناسبة لشحنتك',
          body: [
            'نبدأ بعدد الغرف أو قائمة الأثاث: غرفة نوم، صالون، مطبخ، أو شحنة مكتبية. ثم نقدر الحجم التقريبي ونرى هل تكفي مركبة صغيرة أم نحتاج مساحة أكبر للأثاث الطويل والأجهزة. لا نحمل شحنة أكبر من طاقة المركبة لأن ذلك يضر بالأثاث وبسلامة الطريق.',
            'إذا كانت النقلة بين مدن بعيدة مثل الدمام إلى الرياض أو جدة، نراعي مسافة الطريق ووقت الوصول وننسق موعداً مناسباً معك.',
          ],
          list: ['تقدير حجم الشحنة من الغرف والأثاث', 'اختيار مركبة صغيرة أو أكبر حسب الحاجة', 'حساب عدد العمال والوقت المتوقع', 'إضافة خدمات التغليف أو الكرين عند اللزوم'],
        },
        {
          h2: 'متى تختار مركبة كبيرة أو أكثر من مركبة',
          body: [
            'تحتاج مركبة أكبر عندما يكون لديك فيلا، معرض، أو مكتب بعدة غرف. كما تحتاج أكثر من مركبة إذا كان الحجم كبيراً أو إذا أردت فصل الأثاث الثقيل عن الأغراض الخفيفة لتسريع التفريغ.',
            'في المقابل، نقلة غرفة نوم واحدة داخل نفس الحي قد تكفي بمركبة صغيرة وعدد محدود من العمال، لذلك لا تدفع كلفة مركبة كبيرة بلا داعٍ.',
          ],
        },
        {
          h2: 'النقل بين المدن ومركبات مخصصة',
          body: [
            'للنقل بين المدن مثل الدمام إلى الرياض أو جدة، نستخدم مركبات مخصصة للمسافة الطويلة مع تخطيط تحميل يراعي الوقت والراحة. ننسق موعد الوصول معك قبل المغادرة حتى لا تنتظر طويلاً في الوجهة.',
            'إذا كانت الشحنة كبيرة جداً، نرتب أكثر من مركبة أو رحلة في نفس اليوم أو على مدار يومين حسب الجدول. هذا يسمح بتفريغ تدريجي في الموقع الجديد دون خلط القطع أو التأثير على الترتيب.',
            'نحرص على أن تكون المركبة نظيفة ومجهزة قبل كل نقلة: أحزمة تثبيت، أغطية حماية، وأدوات تحميل مناسبة. هذا يقلل من المخاطر على الأثاث ويحافظ على مظهر الشحنة حتى التسليم.',
          ],
        },
        {
          h2: 'نقل بالأثاث الطويل والأجهزة الثقيلة',
          body: [
            'الأثاث الطويل مثل الخزائن الطويلة، الطاولات الكبيرة، والأجهزة مثل الثلاجة والمكيف تحتاج تأميناً إضافياً داخل المركبة. نستخدم أحزمة وتخطيط تحميل يمنع الانزلاق، ونجهز فتحات التحميل حسب مكان الصعود والنزول.',
            'إذا كان المبنى بلا مصعد والطابق مرتفعاً، نذكر ذلك في العرض حتى نضيف العمالة أو الرفع المناسب بدل الاكتشاف يوم النقل.',
          ],
        },
        {
          h2: 'تجهيز المركبة قبل التحميل',
          body: [
            'قبل وصول الشحنة نجهز المركبة بالأحزمة والأغطية والمواد المطلوبة. نراجع نوع الأرضية ومسار التحميل حتى لا تتعطل العملية بسبب نقص أداة أو مساحة غير مناسبة.',
            'للنقل بين المدن نختار مركبة لها سعة كافية للمسافة والحجم، وننسق وقت الوصول معك قبل المغادرة. إذا احتجت أكثر من مركبة أو رحلة، نوضح ذلك في عرض السعر حتى لا تكون هناك مفاجآت.',
            'نحرص على تحميل الأثقال في الأسفل والأغراض الخفيفة فوقها، مع تثبيت القطع الطويلة بالأحزمة. هذا يحافظ على توازن المركبة وسلامة الأثاث أثناء الطريق.',
            'خدمة نقل العفش بالمركبات متاحة على مدار الساعة: سواء كان نقلك صباحاً أو مساءً أو في عطلة نهاية الأسبوع، ننسق موعداً مناسباً معك ونرسل تأكيداً قبل يوم التنفيذ.',
            'إذا كان لديك شحنة خاصة مثل معرض سيارات أو معدات ثقيلة، تواصل معنا بوصف دقيق وسنرشح المركبة والعمال المناسبين مع عرض سعر واضح.',
            'جميع مركباتنا تفي بمتطلبات النقل الآمن داخل المملكة، ونختار منها الأنسب حسب حجم الشحنة ومسافة الطريق.',
            'خدمة نقل العفش بالمركبات متاحة على مدار الساعة لجميع المدن التي نخدمها، وننسق المواعيد حسب راحتك.',
          ],
          list: ['اختيار مركبة حسب حجم الشحنة', 'تجهيز أحزمة وأغطية قبل التحميل', 'تثبيت الأثاث داخل المركبة', 'تنسيق الوقت والمسار للنقل بين المدن'],
        },
      ],
      faqs: [
        { q: 'كم عدد السيارات المتاحة لنقل العفش؟', a: 'نوفر مركبات مختلفة حسب حجم الشحنة. أخبرنا بعدد الغرف أو أرسل صور الأثاث وسنقترح المركبة المناسبة مع عرض السعر.' },
        { q: 'هل السيارة مجهزة بأحزمة وتأمين؟', a: 'نستخدم أحزمة وتأمينات داخل المركبة حسب نوع الشحنة، ونغطي القطع الحساسة قبل التحميل.' },
        { q: 'هل تنقلون بين المدن بمركبة واحدة؟', a: 'نعم، للنقل بين المدن نستخدم مركبة مناسبة للمسافة والحجم، وننسق المواعيد حسب الطريق.' },
        { q: 'ماذا لو احتجت أكثر من مركبة؟', a: 'إذا كانت الشحنة كبيرة، نرتب أكثر من مركبة أو رحلة حسب الجدول المتاح، ونوضح ذلك في عرض السعر.' },
        { q: 'هل يمكنني رؤية صور المركبات؟', a: 'نرسل صوراً للمركبات المتاحة عند الطلب قبل تأكيد الحجز.' },
      ],
      related: [
        { label: 'كراتين ونقل عفش', path: '/services/packing-boxes/' },
        { label: 'نقل اثاث', path: '/services/furniture-moving/' },
        { label: 'مسارات النقل', path: '/moving-to/' },
      ],
      cta: 'اطلب تحديد مركبة النقل',
    },
    en: {
      slug: 'moving-trucks',
      title: 'Moving Trucks for Furniture | Right Vehicle for Your Load',
      description: 'Furniture moving trucks sized to your shipment — from small apartments to offices and villas. Packing, loading and safe transport 24/7.',
      h1: 'Furniture moving trucks and vehicles',
      sub: 'We choose the right moving vehicle for your load size and route, with loading and packing crews on request.',
      intro: [
        'Choosing the right furniture moving truck changes both cost and safety. A small vehicle for a two-room apartment is not the same as one needed for a full villa or office move. We review shipment volume, large furniture count and packed goods before selecting the vehicle and crew.',
        'Our teams work in Dammam, Khobar, Jubail, Al-Ahsa, Riyadh, Jeddah and Makkah, coordinating local and intercity moves. If the shipment needs crane lifting because of high floors or heavy furniture, we add that service within the same plan.',
      ],
      sections: [
        {
          h2: 'How we choose the right vehicle for your load',
          body: [
            'We start with room count or an item list: one bedroom, a majlis, a kitchen, or an office shipment. Then we estimate volume and see whether a small vehicle is enough or more space is needed for long furniture and appliances. We do not overload a vehicle because it damages furniture and road safety.',
            'For long-distance moves such as Dammam to Riyadh or Jeddah, we consider route distance and arrival time, then schedule a suitable date with you.',
          ],
          list: ['Estimating load size from rooms and furniture', 'Choosing a smaller or larger vehicle as needed', 'Calculating workers and expected time', 'Adding packing or crane services when required'],
        },
        {
          h2: 'When you need a larger truck or more than one vehicle',
          body: [
            'You need a larger vehicle for a villa, showroom or multi-room office. You may need more than one vehicle if the volume is large or if you want to separate heavy furniture from light goods to speed unloading.',
            'On the other hand, moving one bedroom within the same area may be covered by a small vehicle and a limited crew, so you do not pay for an unnecessarily large truck.',
          ],
        },
        {
          h2: 'Intercity moves and dedicated vehicles',
          body: [
            'For intercity moves such as Dammam to Riyadh or Jeddah, we use dedicated long-distance vehicles with a loading plan that considers time and comfort. We coordinate arrival time with you before departure so you do not wait long at the destination.',
            'If the shipment is very large, we arrange more than one vehicle or trip on the same day or across two days according to schedule. This allows gradual unloading at the new location without mixing pieces or affecting arrangement.',
            'We ensure the vehicle is clean and equipped before every move: securing straps, protective covers and suitable loading tools. This reduces risk to furniture and keeps the shipment in good condition until delivery.',
          ],
        },
        {
          h2: 'Long furniture and heavy appliances',
          body: [
            'Long furniture such as wardrobes, large tables and appliances like refrigerators and air conditioners need extra securing inside the vehicle. We use straps and a loading plan that prevents sliding, and prepare loading access based on stairs and entrance width.',
            'If the building has no elevator and the floor is high, we mention it in the quote so we can add labor or lifting instead of discovering it on moving day.',
          ],
        },
        {
          h2: 'Preparing the vehicle before loading',
          body: [
            'Before the shipment arrives we prepare the vehicle with straps, covers and required materials. We review floor type and loading path so the process is not delayed by missing tools or unsuitable space.',
            'For intercity moves we choose a vehicle with enough capacity for distance and size, and coordinate arrival time with you before departure. If you need more than one vehicle or trip, we explain that in the quote so there are no surprises.',
            'We load heavy items at the bottom and light goods on top, securing long pieces with straps. This keeps the vehicle balanced and furniture safe during the trip.',
            'Furniture moving by vehicle is available around the clock: whether your move is morning, evening or on a weekend, we schedule a suitable time and send confirmation before execution day.',
            'If you have a special shipment such as a car showroom or heavy equipment, contact us with a precise description and we will recommend the right vehicle and crew with a clear quote.',
            'All our vehicles meet safe transport requirements inside the Kingdom, and we choose the most suitable one based on shipment size and route distance.',
            'The vehicle-based furniture moving service is available around the clock for all cities we serve, and we schedule times according to your convenience.',
          ],
          list: ['Choosing a vehicle by shipment size', 'Preparing straps and covers before loading', 'Securing furniture inside the vehicle', 'Coordinating time and route for intercity moves'],
        },
      ],
      faqs: [
        { q: 'How many trucks are available for furniture moving?', a: 'We provide different vehicles according to shipment size. Tell us the number of rooms or send furniture photos and we will suggest the right vehicle with a quote.' },
        { q: 'Is the truck equipped with straps and insurance?', a: 'We use straps and load securing according to shipment type, and cover sensitive pieces before loading.' },
        { q: 'Do you move between cities with one truck?', a: 'Yes. For intercity moves we use a vehicle suited to distance and size, and schedule timing according to the route.' },
        { q: 'What if I need more than one truck?', a: 'If the shipment is large, we arrange more than one vehicle or trip according to availability, and explain that in the quote.' },
        { q: 'Can I see photos of the trucks?', a: 'We send photos of available vehicles on request before confirming the booking.' },
      ],
      related: [
        { label: 'Packing boxes & crates', path: '/services/packing-boxes/' },
        { label: 'Furniture moving service', path: '/services/furniture-moving/' },
        { label: 'Moving routes', path: '/moving-to/' },
      ],
      cta: 'Request truck selection',
    },
  },
};

export function getServiceCopy(slug: string, lang: Lang) {
  return servicePages[slug]?.[lang] ?? null;
}
