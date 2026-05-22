import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        about: 'About',
        features: 'Features',
        howItWorks: 'How it works',
        team: 'Team',
        faq: 'FAQ',
        contact: 'Contact',
        getApp: 'Get the app',
      },

      hero: {
        eyebrow: 'AI companion for autism support',
        titlePre: 'Helping every person',
        titleHighlight: 'find their rhythm.',
        subtitle:
          'Autimate is the AI companion designed with families, therapists, and individuals with autism in mind — building gentle daily routines, calming interactions, and real progress you can see.',
        cta1: 'Get the app',
        cta2: 'See how it works',
        metaTrusted: 'Trusted by 12,000+ families',
        metaReviews: '4,800+ reviews',
        appGreeting: 'Welcome back',
        appLabel: 'Today',
        appPrompt: 'Pick a gentle activity to start with.',
        tileLearn: 'Learn',
        tilePlay: 'Play',
        tileProgress: 'Progress',
        tileRewards: 'Rewards',
        streakLabel: 'Current streak',
        daysShort: 'days',
        progressTitle: 'Weekly progress',
        weeklyLabel: 'This week',
        barCommunication: 'Communication',
        barEmotion: 'Emotion',
        barRoutines: 'Daily routines',
        trustLine: 'Loved by parents, therapists & schools',
      },

      about: {
        eyebrow: 'About Autimate',
        title: 'A calmer, kinder way to grow every day.',
        whatIsText:
          'Autimate is an intelligent companion that supports individuals with autism and the people around them. We blend behavioural science with thoughtful AI so learning, communication and daily routines feel natural — not overwhelming.',
        visionText:
          'We believe every person deserves to develop in their own way, at their own pace. Our tools give families clear progress, soft nudges, and the confidence that someone has their back.',
        feature1Title: 'Personalised daily plans',
        feature1Text: 'Routines adapt to mood, energy and preferences — never a one-size-fits-all schedule.',
        feature2Title: 'Insights that actually help',
        feature2Text: 'Clean weekly reports designed for parents and specialists, not a wall of numbers.',
        feature3Title: 'Built with specialists',
        feature3Text: 'Therapists, parents and educators shape every screen — so the app feels human, never clinical.',
        statFamilies: 'Families supported',
        statSatisfaction: 'Parent satisfaction',
        statSupport: 'Quiet, gentle support',
      },

      features: {
        eyebrow: 'Built with care',
        title: 'Everything you need, nothing in the way.',
        subtitle: 'A small, focused set of tools that handle the heavy lifting — so families and individuals can focus on what matters.',
        card1Title: 'Emotion-aware AI',
        card1Text:
          'Autimate gently reads facial cues and voice tone to understand mood, then suggests calming activities or simply gives space — always on the user’s terms.',
        cue1: 'Calm detected',
        cue2: 'Mood: focused',
        cue3: 'Routine completed',
        card2Title: 'Friendly assistant',
        card2Text:
          'A patient AI assistant that uses simple language, supports learning by repetition, and gives plenty of room to think.',
        card3Title: 'Adaptive routines',
        card3Text:
          'Daily plans that adjust to energy and progress — gentler on tough days, more challenging when ready.',
        card4Title: 'Insights for families',
        card4Text:
          'Clear weekly reports and small daily wins surface what matters, without the noise of a data dashboard.',
      },

      how: {
        eyebrow: 'How it works',
        title: 'Set up in minutes. Grow for years.',
        subtitle: 'A simple onboarding, a calm daily rhythm, and real progress you can feel.',
        step1Title: 'Tell us about you',
        step1Text:
          'Answer a short, friendly questionnaire so Autimate can shape itself to your child’s pace and preferences.',
        step1Cta: 'Personalise',
        step2Title: 'Follow gentle routines',
        step2Text:
          'Small daily activities — learning, play, communication — that adapt to mood and energy.',
        step2Cta: 'Stay consistent',
        step3Title: 'See real progress',
        step3Text:
          'Weekly insights and quiet celebrations of every win, designed for families, not dashboards.',
        step3Cta: '',
      },

      showcase: {
        eyebrow: 'Download',
        title: 'Carry Autimate with you, wherever you go.',
        description:
          'A pocket companion for calmer mornings, easier transitions, and more confident days. Free to start, kind by design.',
        feature1: 'Daily routines that adapt to mood',
        feature2: 'Emotion-aware AI conversations',
        feature3: 'Weekly insights for parents and therapists',
        downloadOn: 'Download on the',
        getItOn: 'Get it on',
        appLabel: 'Today',
        appPrompt: 'Ready when you are.',
        tileFocus: 'Focus',
        tileTalk: 'Talk',
        streakLabel: 'On streak',
        chipOnline: 'Calm assistant online',
        chipRated: 'Rated by 4,800+ parents',
      },

      testimonials: {
        eyebrow: 'Loved by families',
        title: 'A small change in our day. A big change in our lives.',
        subtitle: 'Real words from real parents and therapists using Autimate every day.',
        t1: {
          quote:
            'Mornings used to be a battle. With Autimate, my son knows what comes next, on his terms — and he actually looks forward to his routine.',
          name: 'Yasmine A.',
          role: 'Parent · Cairo',
        },
        t2: {
          quote:
            'I’ve worked with apps before but Autimate is the first one that feels designed with us, not at us. The insights are gentle, never clinical.',
          name: 'Dr. Karim S.',
          role: 'Pediatric therapist',
        },
        t3: {
          quote:
            'The mood-aware suggestions are uncanny. On hard days it pulls back and on calm days it gently challenges. Exactly what we needed.',
          name: 'Layla M.',
          role: 'Parent · Alexandria',
        },
      },

      team: {
        eyebrow: 'The team',
        title: 'Made by people who care.',
        subtitle: 'A small team of engineers, designers and clinicians building Autimate in the open.',
        member1: { name: 'Mohamed Hussein', role: 'Machine Learning Engineer' },
        member2: { name: 'Ahmed Ashraf', role: 'Backend Developer' },
        member3: { name: 'Shimaa Alaa', role: 'UI / UX Designer' },
        member4: { name: 'Reem Hesham', role: 'Machine Learning Engineer' },
        member5: { name: 'Doha Abdelrazek', role: 'Mobile Developer' },
      },

      faq: {
        eyebrow: 'Questions',
        title: 'Quiet answers to common questions.',
        subtitle:
          'Can’t find what you need? We’re a small team — write to us and we’ll reply personally.',
        ctaContact: 'Talk to the team',
        q1: {
          q: 'Who is Autimate designed for?',
          a: 'Autimate is built for individuals with autism of all ages — and the families, therapists and educators who support them. Activities scale gently as the user grows.',
        },
        q2: {
          q: 'Is Autimate free to use?',
          a: 'Autimate is free to download and includes a generous free tier. We offer an optional family plan that unlocks deeper insights for clinicians and parents.',
        },
        q3: {
          q: 'How does the AI keep things calm?',
          a: 'Our models are tuned to be patient and gentle. They favour fewer, clearer suggestions, respect silence, and adapt language to the user’s vocabulary.',
        },
        q4: {
          q: 'What about privacy?',
          a: 'Privacy is the default. Sensitive data stays on the device whenever possible, and nothing is shared without explicit consent from a parent or guardian.',
        },
        q5: {
          q: 'Can therapists use Autimate with their clients?',
          a: 'Yes — many already do. A dedicated specialist view lets clinicians invite families, leave notes, and follow weekly progress with the family’s permission.',
        },
      },

      contact: {
        eyebrow: 'Contact',
        title: 'Get in touch — a real human will reply.',
        subtitle:
          'Whether you’re a parent, a therapist, or just curious about Autimate — we’d love to hear from you.',
        emailLabel: 'Email',
        phoneLabel: 'Phone',
        addressLabel: 'Address',
        addressText: 'Mansoura, Egypt',
        name: 'Name',
        namePlaceholder: 'Your full name',
        emailField: 'Email',
        emailPlaceholder: 'you@example.com',
        phoneField: 'Phone',
        phonePlaceholder: 'Optional',
        message: 'Message',
        messagePlaceholder: 'Tell us a little about your situation…',
        submit: 'Send message',
        sent: 'Thanks — we’ll be in touch',
        fineprint:
          'We typically reply within 24 hours on weekdays. Your data stays with us — never sold, never shared.',
      },

      footer: {
        tagline:
          'A gentle AI companion built with families, for everyone on the autism spectrum.',
        product: 'Product',
        company: 'Company',
        contactUs: 'Contact',
        download: 'Download',
        testimonials: 'Testimonials',
        rights: 'All rights reserved.',
        madeWith: 'Made with',
        forChildren: 'for the autism community',
      },

      chatbot: {
        welcomeBubble: 'Hi there — how can I help today?',
        welcomeMessage:
          'Hello! 👋 I’m here to help. Ask me anything about Autimate.',
        botName: 'Autimate assistant',
        online: 'Online now',
        inputPlaceholder: 'Type your message…',
        quickReply1: 'What is Autimate?',
        quickReply2: 'How do I sign up?',
        autoResponse: 'Thanks for reaching out — a team member will be with you shortly.',
      },
    },
  },

  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        about: 'عن المشروع',
        features: 'المميزات',
        howItWorks: 'كيف يعمل',
        team: 'الفريق',
        faq: 'الأسئلة الشائعة',
        contact: 'تواصل معنا',
        getApp: 'حمّل التطبيق',
      },

      hero: {
        eyebrow: 'رفيق ذكي لدعم التوحد',
        titlePre: 'لمساعدة كل شخص',
        titleHighlight: 'على إيجاد إيقاعه الخاص.',
        subtitle:
          'Autimate رفيق مدعوم بالذكاء الاصطناعي صُمم بمشاركة الأسر والمتخصصين والأفراد المصابين بالتوحد، ليوفر روتيناً يومياً هادئاً وتفاعلاً مريحاً وتقدماً واضحاً.',
        cta1: 'حمّل التطبيق',
        cta2: 'شاهد كيف يعمل',
        metaTrusted: 'يثق بنا أكثر من 12,000 عائلة',
        metaReviews: '+4,800 تقييم',
        appGreeting: 'مرحباً بعودتك',
        appLabel: 'اليوم',
        appPrompt: 'اختر نشاطاً هادئاً لتبدأ به.',
        tileLearn: 'تعلم',
        tilePlay: 'العب',
        tileProgress: 'التقدم',
        tileRewards: 'مكافآت',
        streakLabel: 'الإنجاز المتواصل',
        daysShort: 'يوم',
        progressTitle: 'التقدم الأسبوعي',
        weeklyLabel: 'هذا الأسبوع',
        barCommunication: 'التواصل',
        barEmotion: 'المشاعر',
        barRoutines: 'الروتين اليومي',
        trustLine: 'يحبه الآباء والمتخصصون والمدارس',
      },

      about: {
        eyebrow: 'عن Autimate',
        title: 'طريقة أهدأ وأرحم للنمو كل يوم.',
        whatIsText:
          'Autimate رفيق ذكي يدعم الأفراد المصابين بالتوحد والمحيطين بهم. نمزج علم السلوك مع ذكاء اصطناعي مدروس ليصبح التعلم والتواصل والروتين أمراً طبيعياً، لا مرهقاً.',
        visionText:
          'نؤمن أن كل شخص يستحق أن ينمو بطريقته الخاصة وبإيقاعه الخاص. أدواتنا تمنح الأسر تقدماً واضحاً وتوجيهاً لطيفاً وثقةً بوجود من يدعمهم.',
        feature1Title: 'خطط يومية مخصصة',
        feature1Text: 'روتين يتكيف مع الحالة المزاجية والطاقة، وليس جدولاً موحداً للجميع.',
        feature2Title: 'تحليلات تخدم العائلة',
        feature2Text: 'تقارير أسبوعية واضحة مصممة للآباء والمتخصصين، لا جدار من الأرقام.',
        feature3Title: 'بمشاركة المتخصصين',
        feature3Text: 'يساهم المعالجون والآباء والمعلمون في تصميم كل شاشة، ليبقى التطبيق إنسانياً.',
        statFamilies: 'عائلة مدعومة',
        statSatisfaction: 'رضا الآباء',
        statSupport: 'دعم هادئ ولطيف',
      },

      features: {
        eyebrow: 'صُنع بعناية',
        title: 'كل ما تحتاجه، دون أي زحام.',
        subtitle: 'مجموعة صغيرة ومركزة من الأدوات تتكفل بالعمل الثقيل ليتفرغ الجميع لما يهم.',
        card1Title: 'ذكاء يفهم المشاعر',
        card1Text:
          'يلتقط Autimate تعابير الوجه ونبرة الصوت بلطف ليفهم الحالة المزاجية، ثم يقترح أنشطة مهدئة أو يمنح المساحة المطلوبة دائماً وفق رغبة المستخدم.',
        cue1: 'تم رصد الهدوء',
        cue2: 'الحالة: تركيز',
        cue3: 'اكتمل الروتين',
        card2Title: 'مساعد ودود',
        card2Text:
          'مساعد صبور يستخدم لغة بسيطة، يدعم التعلم بالتكرار، ويترك مساحة كافية للتفكير.',
        card3Title: 'روتين متكيف',
        card3Text:
          'خطط يومية تتكيف مع الطاقة والتقدم، أكثر لطفاً في الأيام الصعبة وأكثر تحدياً عند الاستعداد.',
        card4Title: 'تحليلات للأسرة',
        card4Text:
          'تقارير أسبوعية واضحة وانتصارات يومية صغيرة تظهر ما يهم بعيداً عن ضجيج لوحات البيانات.',
      },

      how: {
        eyebrow: 'كيف يعمل',
        title: 'إعداد في دقائق. نمو لسنوات.',
        subtitle: 'تهيئة بسيطة، وإيقاع يومي هادئ، وتقدم حقيقي تشعر به.',
        step1Title: 'حدّثنا عنكم',
        step1Text:
          'استبيان قصير وودود يساعد Autimate على التكيّف مع إيقاع طفلك وتفضيلاته.',
        step1Cta: 'تخصيص',
        step2Title: 'اتبع روتيناً لطيفاً',
        step2Text:
          'أنشطة يومية صغيرة للتعلم واللعب والتواصل تتكيف مع المزاج والطاقة.',
        step2Cta: 'استمر',
        step3Title: 'شاهد التقدم الحقيقي',
        step3Text:
          'تحليلات أسبوعية واحتفال هادئ بكل خطوة، صُممت للأسر لا لوحات البيانات.',
        step3Cta: '',
      },

      showcase: {
        eyebrow: 'حمّل التطبيق',
        title: 'احمل Autimate أينما ذهبت.',
        description:
          'رفيق صغير في جيبك من أجل صباح أهدأ وانتقالات أسهل وأيام أكثر ثقة. مجاني للبدء، ومصمم بلطف.',
        feature1: 'روتين يومي يتكيف مع المزاج',
        feature2: 'محادثات ذكية تراعي المشاعر',
        feature3: 'تحليلات أسبوعية للآباء والمعالجين',
        downloadOn: 'حمّل من',
        getItOn: 'متوفر على',
        appLabel: 'اليوم',
        appPrompt: 'جاهز عندما تكون مستعداً.',
        tileFocus: 'تركيز',
        tileTalk: 'تحدث',
        streakLabel: 'مستمر',
        chipOnline: 'المساعد الهادئ متصل',
        chipRated: 'تقييم +4,800 من الآباء',
      },

      testimonials: {
        eyebrow: 'محبوب من الأسر',
        title: 'تغيير صغير في يومنا. تغيير كبير في حياتنا.',
        subtitle: 'كلمات حقيقية من آباء ومعالجين يستخدمون Autimate يومياً.',
        t1: {
          quote:
            'كانت الصباحات معركة. مع Autimate أصبح ابني يعرف ما الذي سيحدث، وبشروطه، بل ويتطلع لروتينه.',
          name: 'ياسمين أ.',
          role: 'أم · القاهرة',
        },
        t2: {
          quote:
            'استخدمت تطبيقات عديدة، لكن Autimate أول تطبيق نشعر أنه صُمم معنا لا علينا. تحليلاته لطيفة وليست إكلينيكية.',
          name: 'د. كريم س.',
          role: 'معالج أطفال',
        },
        t3: {
          quote:
            'دقّة فهمه للمزاج لافتة. في الأيام الصعبة يخفف، وفي الأيام الهادئة يتحدى بلطف. هذا تماماً ما احتجناه.',
          name: 'ليلى م.',
          role: 'أم · الإسكندرية',
        },
      },

      team: {
        eyebrow: 'الفريق',
        title: 'صنعه أناس يهتمون فعلاً.',
        subtitle: 'فريق صغير من المهندسين والمصممين والمتخصصين يبني Autimate بشفافية.',
        member1: { name: 'محمد حسين', role: 'مهندس تعلم آلي' },
        member2: { name: 'أحمد أشرف', role: 'مطور Backend' },
        member3: { name: 'شيماء علاء', role: 'مصممة UI/UX' },
        member4: { name: 'ريم هشام', role: 'مهندسة تعلم آلي' },
        member5: { name: 'ضحى عبد الرازق', role: 'مطورة تطبيقات الموبايل' },
      },

      faq: {
        eyebrow: 'أسئلة',
        title: 'إجابات هادئة عن الأسئلة الشائعة.',
        subtitle: 'لم تجد ما تبحث عنه؟ نحن فريق صغير، راسلنا وسنرد بأنفسنا.',
        ctaContact: 'تحدث للفريق',
        q1: {
          q: 'لمن صُمم Autimate؟',
          a: 'صُمم Autimate للأفراد المصابين بالتوحد من جميع الأعمار وللأسر والمتخصصين والمعلمين الذين يدعمونهم. تتطور الأنشطة معهم بلطف.',
        },
        q2: {
          q: 'هل Autimate مجاني؟',
          a: 'التطبيق مجاني للتحميل ويتضمن مستوى مجاني سخياً. توجد خطة عائلية اختيارية تفتح تحليلات أعمق للمتخصصين والآباء.',
        },
        q3: {
          q: 'كيف يحافظ الذكاء الاصطناعي على الهدوء؟',
          a: 'نماذجنا مُهيأة لتكون صبورة ولطيفة. تفضّل اقتراحات قليلة وواضحة، وتحترم الصمت، وتتكيف مع لغة المستخدم.',
        },
        q4: {
          q: 'ماذا عن الخصوصية؟',
          a: 'الخصوصية أساس عملنا. تبقى البيانات الحساسة على الجهاز قدر الإمكان، ولا يُشارك شيء دون موافقة صريحة من ولي الأمر.',
        },
        q5: {
          q: 'هل يمكن للمعالجين استخدامه مع عملائهم؟',
          a: 'نعم، يستخدمه الكثيرون بالفعل. توجد واجهة مخصصة للمتخصصين تتيح دعوة الأسر وكتابة الملاحظات ومتابعة التقدم.',
        },
      },

      contact: {
        eyebrow: 'تواصل',
        title: 'تواصل معنا — سيرد إنسان حقيقي.',
        subtitle: 'سواء كنت ولي أمر أو معالجاً أو حتى فضولياً عن Autimate، يسعدنا أن نسمع منك.',
        emailLabel: 'البريد',
        phoneLabel: 'الهاتف',
        addressLabel: 'العنوان',
        addressText: 'المنصورة، مصر',
        name: 'الاسم',
        namePlaceholder: 'اسمك الكامل',
        emailField: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        phoneField: 'الهاتف',
        phonePlaceholder: 'اختياري',
        message: 'الرسالة',
        messagePlaceholder: 'حدثنا قليلاً عن وضعكم…',
        submit: 'إرسال الرسالة',
        sent: 'شكراً — سنتواصل قريباً',
        fineprint:
          'عادةً نرد خلال 24 ساعة في أيام العمل. بياناتك تبقى معنا، ولا تُباع ولا تُشارك.',
      },

      footer: {
        tagline:
          'رفيق ذكي هادئ صُنع مع الأسر، لكل من هم على طيف التوحد.',
        product: 'المنتج',
        company: 'الشركة',
        contactUs: 'تواصل',
        download: 'حمّل',
        testimonials: 'آراء العملاء',
        rights: 'جميع الحقوق محفوظة.',
        madeWith: 'صُنع بـ',
        forChildren: 'لمجتمع التوحد',
      },

      chatbot: {
        welcomeBubble: 'مرحباً — كيف يمكنني المساعدة اليوم؟',
        welcomeMessage:
          'أهلاً! 👋 أنا هنا للمساعدة. اسألني أي شيء عن Autimate.',
        botName: 'مساعد Autimate',
        online: 'متصل الآن',
        inputPlaceholder: 'اكتب رسالتك…',
        quickReply1: 'ما هو Autimate؟',
        quickReply2: 'كيف أسجل؟',
        autoResponse: 'شكراً لرسالتك — سيتواصل معك أحد أعضاء الفريق قريباً.',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('language') || 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
