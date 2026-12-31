export type Language = 'en' | 'bn' | 'hi';

export interface SubjectItem {
  id: 'english' | 'geography' | 'history' | 'hindi' | 'bengali';
  name: string;
  tagline: string;
  focus: string[];
  gradeLabel: string;
}

export interface PillarItem {
  id: 'interactive' | 'updates' | 'fees';
  title: string;
  description: string;
  highlight: string;
}

export interface TranslationContent {
  langCode: Language;
  meta: {
    title: string;
    description: string;
  };
  brandName: string;
  brandShort: string;
  nav: {
    subjects: string;
    whyUs: string;
    educator: string;
    contact: string;
    switchLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    menuLabel: string;
  };
  hero: {
    headline: string;
    subline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    trustCaption: string;
    floatingLabelTop: string;
    floatingLabelBottom: string;
    imageAlt: string;
  };
  subjects: {
    heading: string;
    subheading: string;
    boardNote: string;
    items: SubjectItem[];
  };
  whyUs: {
    heading: string;
    subheading: string;
    items: PillarItem[];
  };
  educator: {
    heading: string;
    name: string;
    credentials: string;
    role: string;
    bio: string;
    quote: string;
    badges: string[];
    subjectsTaughtLabel: string;
    boardsLabel: string;
    boardsValue: string;
    gradesLabel: string;
    gradesValue: string;
    imageAlt: string;
  };
  contact: {
    heading: string;
    subheading: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    landmark: string;
    fullAddressCopy: string;
    phoneLabel: string;
    phoneDisplay: string;
    whatsappLabel: string;
    whatsappDisplay: string;
    callCta: string;
    whatsappCta: string;
    directionsCta: string;
    visitNote: string;
    whatsappPrefill: string;
    copyLabel: string;
    copiedLabel: string;
    mapTitle: string;
    mapLabel: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    callAria: string;
    whatsappAria: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    scrollTopLabel: string;
  };
}

export const PHONE_RAW = '918617275205';
export const PHONE_TEL = '+918617275205';
export const PHONE_DISPLAY_LOCAL = '8617275205';
export const WHATSAPP_RAW = '917686931756';
export const WHATSAPP_DISPLAY = '+91 76869 31756';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=46%2F11B+Becharam+Chatterjee+Rd+Near+New+Loknath+Baba+Mandir+Behala+Kolkata+700034';
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=46%2F11B%20Becharam%20Chatterjee%20Rd%2C%20Behala%2C%20Kolkata%20700034%2C%20Near%20New%20Loknath%20Baba%20Mandir&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    langCode: 'en',
    meta: {
      title: 'Grammar Garden | ICSE & CBSE Tuition in Behala, Kolkata',
      description:
        'Trusted ICSE & CBSE tuition for Grades 3 to 10 in Behala, Kolkata. English, Geography, History, Hindi & Bengali taught by Monalisa Debnath, M.A. (Eng), B.Ed.',
    },
    brandName: 'Grammar Garden',
    brandShort: 'Grammar Garden',
    nav: {
      subjects: 'Subjects',
      whyUs: 'Why Us',
      educator: 'Educator',
      contact: 'Contact',
      switchLabel: 'Choose language',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      menuLabel: 'Navigation menu',
    },
    hero: {
      headline: 'Because your Child deserves the Best',
      subline: 'Trusted by Parents. Loved by Students.',
      description:
        'Warm, structured tuition in Behala, Kolkata where strong concepts, confident writing, and personal care help every learner bloom.',
      primaryCta: 'Enroll Now',
      secondaryCta: '86172 75205',
      trustCaption: 'English • Geography • History • Hindi • Bengali',
      floatingLabelTop: 'Grades 3–10',
      floatingLabelBottom: 'Behala, Kolkata',
      imageAlt:
        'Smiling ICSE and CBSE students learning with books, pencil, and globe at Grammar Garden',
    },
    subjects: {
      heading: 'Subjects We Nurture',
      subheading:
        'Clear syllabus coverage for both ICSE and CBSE boards with steady practice, neat answer-writing, and doubt-clearing in every class.',
      boardNote: 'Small focused batches for ICSE & CBSE',
      items: [
        {
          id: 'english',
          name: 'English',
          tagline: 'Grammar, literature & confident expression',
          focus: ['Grammar & Composition', 'Comprehension', 'Literature Analysis'],
          gradeLabel: 'Grades 3–10',
        },
        {
          id: 'geography',
          name: 'Geography',
          tagline: 'Maps, climate & real-world concepts',
          focus: ['Map Pointing', 'Physical Geography', 'Board Diagrams'],
          gradeLabel: 'Grades 3–10',
        },
        {
          id: 'history',
          name: 'History',
          tagline: 'Story-led lessons that actually stick',
          focus: ['Timelines & Events', 'Civics Concepts', 'Structured Answers'],
          gradeLabel: 'Grades 3–10',
        },
        {
          id: 'hindi',
          name: 'Hindi',
          tagline: 'Clear grammar, spelling & fluent writing',
          focus: ['Vyakaran Mastery', 'Essay & Letter', 'Textbook Revision'],
          gradeLabel: 'Grades 3–10',
        },
        {
          id: 'bengali',
          name: 'Bengali',
          tagline: 'Strong foundation in literature & language',
          focus: ['Byakaran Clarity', 'Rachana Practice', 'Prose & Poetry'],
          gradeLabel: 'Grades 3–10',
        },
      ],
    },
    whyUs: {
      heading: 'Why Parents Trust Us',
      subheading:
        'Steady academic growth without stress — built around patient guidance, regular feedback, and honest local accessibility.',
      items: [
        {
          id: 'interactive',
          title: 'Fun & Interactive Teaching Methods',
          description:
            'Lessons stay lively through visual maps, story-based history, simple grammar drills, and open questions so children never hesitate to speak up.',
          highlight: 'Active Learning',
        },
        {
          id: 'updates',
          title: 'Regular Parent-Teacher Updates',
          description:
            'Clear progress check-ins after class tests and unit revisions keep parents informed about strengths, attendance, and areas needing extra care.',
          highlight: 'Close Feedback',
        },
        {
          id: 'fees',
          title: 'Affordable Fee Structure',
          description:
            'Quality personal mentorship for ICSE and CBSE families in Behala with simple, transparent monthly fees and zero hidden charges.',
          highlight: 'Fair & Clear',
        },
      ],
    },
    educator: {
      heading: 'Meet Your Educator',
      name: 'Monalisa Debnath',
      credentials: 'M.A. (Eng), B.Ed.',
      role: 'Founder & Lead Educator',
      bio: 'With dedicated academic training in English literature and pedagogy (B.Ed.), Monalisa Debnath creates a calm, encouraging classroom where students genuinely understand their lessons instead of memorising blindly.',
      quote:
        'Every child learns at their own rhythm. With patience, clear grammar, and regular encouragement, confidence grows naturally.',
      badges: ['M.A. (English)', 'B.Ed. Qualified', 'Personal Attention'],
      subjectsTaughtLabel: 'Core Subjects',
      boardsLabel: 'Boards',
      boardsValue: 'ICSE & CBSE',
      gradesLabel: 'Classes',
      gradesValue: 'Grades 3 to 10',
      imageAlt:
        'Notebook, pencil, protractor, globe, and sprouting leaves representing Grammar Garden',
    },
    contact: {
      heading: 'Visit Grammar Garden',
      subheading:
        'Call or send a WhatsApp message to ask about batch timings, subject combinations, and seat availability for the new term.',
      addressLabel: 'Center Address',
      addressLine1: '46/11B, Becharam Chatterjee Rd',
      addressLine2: 'Behala, Kolkata - 700034',
      landmark: 'Near New Loknath Baba Mandir',
      fullAddressCopy:
        '46/11B, Becharam Chatterjee Rd, Behala, Kolkata - 700034 (Near New Loknath Baba Mandir)',
      phoneLabel: 'Phone',
      phoneDisplay: '+91 86172 75205',
      whatsappLabel: 'WhatsApp',
      whatsappDisplay: '+91 76869 31756',
      callCta: 'Call Now',
      whatsappCta: 'WhatsApp Chat',
      directionsCta: 'Get Directions',
      visitNote: 'Inquiries open daily for ICSE & CBSE Grades 3–10.',
      whatsappPrefill:
        "Hello Ma'am, I would like to inquire about admission and batch timings at Grammar Garden (Behala).",
      copyLabel: 'Copy',
      copiedLabel: 'Copied!',
      mapTitle: 'Grammar Garden Location Map — Behala, Kolkata',
      mapLabel: 'Find Us on Google Maps',
    },
    mobileBar: {
      call: 'Call Now',
      whatsapp: 'WhatsApp',
      callAria: 'Call Grammar Garden at 86172 75205',
      whatsappAria: 'Chat with Grammar Garden on WhatsApp at 76869 31756',
    },
    footer: {
      tagline: 'ICSE & CBSE Tuition • Grades 3 to 10 • Behala, Kolkata',
      copyright: 'Grammar Garden. Guided by Monalisa Debnath, M.A. (Eng), B.Ed.',
      scrollTopLabel: 'Scroll to top',
    },
  },

  bn: {
    langCode: 'bn',
    meta: {
      title: 'গ্রামার গার্ডেন | বেহালা, কলকাতায় ICSE ও CBSE টিউশন',
      description:
        'বেহালা, কলকাতায় শ্রেণি ৩ থেকে ১০-এর ICSE ও CBSE টিউশন। ইংরেজি, ভূগোল, ইতিহাস, হিন্দি ও বাংলা পড়ান মোনালিসা দেবনাথ, এম.এ. (ইংরেজি), বি.এড.।',
    },
    brandName: 'গ্রামার গার্ডেন',
    brandShort: 'গ্রামার গার্ডেন',
    nav: {
      subjects: 'বিষয়সমূহ',
      whyUs: 'কেন আমরা',
      educator: 'শিক্ষিকা',
      contact: 'যোগাযোগ',
      switchLabel: 'ভাষা নির্বাচন করুন',
      openMenuLabel: 'মেনু খুলুন',
      closeMenuLabel: 'মেনু বন্ধ করুন',
      menuLabel: 'নেভিগেশন মেনু',
    },
    hero: {
      headline: 'কারণ আপনার সন্তানের প্রাপ্য সবচেয়ে সেরাটাই',
      subline: 'অভিভাবকদের আস্থা। ছাত্রছাত্রীদের ভালোবাসা।',
      description:
        'বেহালা, কলকাতায় আন্তরিক ও যত্নশীল টিউশন—যেখানে সহজ ব্যাখ্যা, পরিষ্কার লেখা এবং ব্যক্তিগত নজরের মাধ্যমে প্রতিটি শিশু আনন্দের সাথে শেখে।',
      primaryCta: 'ভর্তির খোঁজ নিন',
      secondaryCta: '86172 75205',
      trustCaption: 'ইংরেজি • ভূগোল • ইতিহাস • হিন্দি • বাংলা',
      floatingLabelTop: 'শ্রেণি ৩–১০',
      floatingLabelBottom: 'বেহালা, কলকাতা',
      imageAlt:
        'গ্রামার গার্ডেনে বই, পেন্সিল ও গ্লোব নিয়ে হাসিমুখে পড়াশোনা করছে ছাত্রছাত্রীরা',
    },
    subjects: {
      heading: 'যে বিষয়গুলি পড়ানো হয়',
      subheading:
        'আইসিএসই ও সিবিএসই উভয় বোর্ডের সিলেবাস অনুযায়ী নিয়মিত অনুশীলন, সুন্দর উত্তর লেখা এবং প্রতিটি ক্লাসে প্রশ্নোত্তরের মাধ্যমে পরিষ্কার ধারণা তৈরি।',
      boardNote: 'আইসিএসই ও সিবিএসই-র জন্য ছোট ও মনোযোগী ব্যাচ',
      items: [
        {
          id: 'english',
          name: 'ইংরেজি',
          tagline: 'ব্যাকরণ, সাহিত্য ও আত্মবিশ্বাসী লেখা',
          focus: ['গ্রামার ও কম্পোজিশন', 'কম্প্রিহেনশন', 'সাহিত্য বিশ্লেষণ'],
          gradeLabel: 'শ্রেণি ৩–১০',
        },
        {
          id: 'geography',
          name: 'ভূগোল',
          tagline: 'ম্যাপ, জলবায়ু ও সহজ বাস্তব ধারণা',
          focus: ['ম্যাপ পয়েন্টিং', 'প্রাকৃতিক ভূগোল', 'বোর্ড চিত্র ও নোট'],
          gradeLabel: 'শ্রেণি ৩–১০',
        },
        {
          id: 'history',
          name: 'ইতিহাস',
          tagline: 'গল্পের মতো সহজ ও মনে থাকার পাঠ',
          focus: ['সময়রেখা ও ঘটনা', 'নাগরিকবিজ্ঞান', 'গুছিয়ে উত্তর লেখা'],
          gradeLabel: 'শ্রেণি ৩–১০',
        },
        {
          id: 'hindi',
          name: 'হিন্দি',
          tagline: 'নির্ভুল ব্যাকরণ, বানান ও সাবলীল লেখা',
          focus: ['ব্যাকরণ চর্চা', 'রচনা ও চিঠি', 'পাঠ্যবই রিভিশন'],
          gradeLabel: 'শ্রেণি ৩–১০',
        },
        {
          id: 'bengali',
          name: 'বাংলা',
          tagline: 'সাহিত্য ও ভাষার মজবুত ভিত্তি',
          focus: ['ব্যাকরণ ও বানান', 'রচনা অনুশীলন', 'গদ্য ও পদ্য'],
          gradeLabel: 'শ্রেণি ৩–১০',
        },
      ],
    },
    whyUs: {
      heading: 'অভিভাবকেরা কেন আমাদের ওপর ভরসা করেন',
      subheading:
        'কোনো চাপ ছাড়াই ধারাবাহিক উন্নতি—ধৈর্যশীল পথনির্দেশনা, নিয়মিত খোঁজখবর এবং সাধ্যের মধ্যে ফি কাঠামো।',
      items: [
        {
          id: 'interactive',
          title: 'আনন্দময় ও ইন্টারেক্টিভ পড়ানোর পদ্ধতি',
          description:
            'ম্যাপ, গল্পের ছলে ইতিহাস, সহজ ব্যাকরণ অনুশীলন এবং খোলামেলা আলোচনার মাধ্যমে পড়ানো হয়, যাতে শিশুরা প্রশ্ন করতে কখনোই ভয় না পায়।',
          highlight: 'সক্রিয় শিক্ষা',
        },
        {
          id: 'updates',
          title: 'নিয়মিত অভিভাবক-শিক্ষিকা আপডেট',
          description:
            'ক্লাস টেস্ট ও অধ্যায় শেষের পরীক্ষার পর প্রতিটি ছাত্রছাত্রীর উন্নতি, উপস্থিতি এবং কোন বিষয়ে বেশি যত্ন দরকার—তা অভিভাবকদের জানানো হয়।',
          highlight: 'নিয়মিত যোগাযোগ',
        },
        {
          id: 'fees',
          title: 'সাধ্যের মধ্যে ফি কাঠামো',
          description:
            'বেহালার আইসিএসই ও সিবিএসই পরিবারের জন্য সহজ ও স্বচ্ছ মাসিক ফিতে মানসম্মত ব্যক্তিগত শিক্ষাদান—কোনো লুকানো খরচ নেই।',
          highlight: 'স্বচ্ছ ও সহজ',
        },
      ],
    },
    educator: {
      heading: 'পরিচিত হন শিক্ষিকার সাথে',
      name: 'মোনালিসা দেবনাথ',
      credentials: 'এম.এ. (ইংরেজি), বি.এড.',
      role: 'প্রতিষ্ঠাতা ও প্রধান শিক্ষিকা',
      bio: 'ইংরেজি সাহিত্যে স্নাতকোত্তর ও শিক্ষাবিজ্ঞানে প্রশিক্ষণপ্রাপ্ত (বি.এড.) মোনালিসা দেবনাথ এমন একটি শান্ত ও উৎসাহজনক পরিবেশ গড়ে তোলেন, যেখানে ছাত্রছাত্রীরা মুখস্থ না করে বুঝে পড়া শিখতে পারে।',
      quote:
        'প্রতিটি শিশু নিজের ছন্দে শেখে। ধৈর্য, পরিষ্কার ভাষা আর নিয়মিত উৎসাহ থাকলে আত্মবিশ্বাস আপনিই বেড়ে ওঠে।',
      badges: ['এম.এ. (ইংরেজি)', 'বি.এড. প্রাপ্ত', 'ব্যক্তিগত যত্ন'],
      subjectsTaughtLabel: 'মূল বিষয়সমূহ',
      boardsLabel: 'বোর্ড',
      boardsValue: 'আইসিএসই ও সিবিএসই',
      gradesLabel: 'শ্রেণি',
      gradesValue: '৩ থেকে ১০',
      imageAlt:
        'গ্রামার গার্ডেনের প্রতীক খাতা, পেন্সিল, চাঁদা, গ্লোব ও সবুজ পাতা',
    },
    contact: {
      heading: 'গ্রামার গার্ডেনে আসুন',
      subheading:
        'নতুন সেশনের ব্যাচের সময়, বিষয় বা আসন সম্পর্কে জানতে সরাসরি ফোন করুন অথবা হোয়াটসঅ্যাপে বার্তা পাঠান।',
      addressLabel: 'ঠিকানা',
      addressLine1: '৪৬/১১বি, বেচারাম চ্যাটার্জি রোড',
      addressLine2: 'বেহালা, কলকাতা - ৭০০০৩৪',
      landmark: 'নিউ লোকনাথ বাবা মন্দিরের কাছে',
      fullAddressCopy:
        '৪৬/১১বি, বেচারাম চ্যাটার্জি রোড, বেহালা, কলকাতা - ৭০০০৩৪ (নিউ লোকনাথ বাবা মন্দিরের কাছে)',
      phoneLabel: 'ফোন',
      phoneDisplay: '+91 86172 75205',
      whatsappLabel: 'হোয়াটসঅ্যাপ',
      whatsappDisplay: '+91 76869 31756',
      callCta: 'কল করুন',
      whatsappCta: 'হোয়াটসঅ্যাপ করুন',
      directionsCta: 'ম্যাপে পথ দেখুন',
      visitNote: 'আইসিএসই ও সিবিএসই শ্রেণি ৩–১০-এর ভর্তির খোঁজ প্রতিদিন নেওয়া যাবে।',
      whatsappPrefill:
        'নমস্কার ম্যাম, বেহালার গ্রামার গার্ডেনে ভর্তি ও ব্যাচের সময় সম্পর্কে জানতে চাই।',
      copyLabel: 'কপি',
      copiedLabel: 'কপি হয়েছে!',
      mapTitle: 'গ্রামার গার্ডেনের অবস্থান ম্যাপ — বেহালা, কলকাতা',
      mapLabel: 'গুগল ম্যাপে আমাদের খুঁজুন',
    },
    mobileBar: {
      call: 'কল করুন',
      whatsapp: 'হোয়াটসঅ্যাপ',
      callAria: 'গ্রামার গার্ডেনে কল করুন 86172 75205',
      whatsappAria: 'গ্রামার গার্ডেনের সাথে হোয়াটসঅ্যাপে কথা বলুন 76869 31756',
    },
    footer: {
      tagline: 'আইসিএসই ও সিবিএসই টিউশন • শ্রেণি ৩ থেকে ১০ • বেহালা, কলকাতা',
      copyright: 'গ্রামার গার্ডেন। পরিচালনায়: মোনালিসা দেবনাথ, এম.এ. (ইংরেজি), বি.এড.।',
      scrollTopLabel: 'উপরে যান',
    },
  },

  hi: {
    langCode: 'hi',
    meta: {
      title: 'ग्रामर गार्डन | बेहाला, कोलकाता में ICSE व CBSE ट्यूशन',
      description:
        'बेहाला, कोलकाता में कक्षा 3 से 10 के लिए ICSE और CBSE ट्यूशन। अंग्रेज़ी, भूगोल, इतिहास, हिंदी व बंगाली — मोनालिसा देबनाथ, एम.ए. (अंग्रेज़ी), बी.एड.।',
    },
    brandName: 'ग्रामर गार्डन',
    brandShort: 'ग्रामर गार्डन',
    nav: {
      subjects: 'विषय',
      whyUs: 'क्यों चुनें',
      educator: 'शिक्षिका',
      contact: 'संपर्क',
      switchLabel: 'भाषा चुनें',
      openMenuLabel: 'मेनू खोलें',
      closeMenuLabel: 'मेनू बंद करें',
      menuLabel: 'नेविगेशन मेनू',
    },
    hero: {
      headline: 'क्योंकि आपके बच्चे को मिले सबसे बेहतरीन',
      subline: 'अभिभावकों का भरोसा। बच्चों की पसंद।',
      description:
        'बेहाला, कोलकाता में आत्मीय और सुव्यवस्थित ट्यूशन—जहाँ सरल समझ, साफ लेखन और व्यक्तिगत ध्यान से हर बच्चा आगे बढ़ता है।',
      primaryCta: 'प्रवेश हेतु संपर्क',
      secondaryCta: '86172 75205',
      trustCaption: 'अंग्रेज़ी • भूगोल • इतिहास • हिंदी • बंगाली',
      floatingLabelTop: 'कक्षा 3–10',
      floatingLabelBottom: 'बेहाला, कोलकाता',
      imageAlt:
        'ग्रामर गार्डन में किताब, पेंसिल और ग्लोब के साथ मुस्कुराते हुए पढ़ते छात्र',
    },
    subjects: {
      heading: 'हमारे मुख्य विषय',
      subheading:
        'आईसीएसई और सीबीएसई दोनों बोर्ड के पाठ्यक्रम की पूरी तैयारी—नियमित अभ्यास, सटीक उत्तर लेखन और हर कक्षा में शंका समाधान के साथ।',
      boardNote: 'आईसीएसई और सीबीएसई के लिए छोटे और केंद्रित बैच',
      items: [
        {
          id: 'english',
          name: 'अंग्रेज़ी',
          tagline: 'व्याकरण, साहित्य और आत्मविश्वासपूर्ण लेखन',
          focus: ['ग्रामर व कंपोज़िशन', 'कंप्रीहेंशन', 'साहित्य विश्लेषण'],
          gradeLabel: 'कक्षा 3–10',
        },
        {
          id: 'geography',
          name: 'भूगोल',
          tagline: 'मानचित्र, जलवायु और सरल अवधारणाएँ',
          focus: ['मैप पॉइंटिंग', 'भौतिक भूगोल', 'बोर्ड आरेख'],
          gradeLabel: 'कक्षा 3–10',
        },
        {
          id: 'history',
          name: 'इतिहास',
          tagline: 'कहानी जैसे सरल और याद रहने वाले पाठ',
          focus: ['समयरेखा व घटनाएँ', 'नागरिक शास्त्र', 'सटीक उत्तर लेखन'],
          gradeLabel: 'कक्षा 3–10',
        },
        {
          id: 'hindi',
          name: 'हिंदी',
          tagline: 'सही व्याकरण, वर्तनी और प्रभावशाली लेखन',
          focus: ['व्याकरण अभ्यास', 'निबंध व पत्र', 'पाठ्यपुस्तक पुनरावृत्ति'],
          gradeLabel: 'कक्षा 3–10',
        },
        {
          id: 'bengali',
          name: 'बंगाली',
          tagline: 'साहित्य और भाषा की मजबूत नींव',
          focus: ['व्याकरण स्पष्टता', 'रचना अभ्यास', 'गद्य व पद्य'],
          gradeLabel: 'कक्षा 3–10',
        },
      ],
    },
    whyUs: {
      heading: 'अभिभावक हम पर क्यों भरोसा करते हैं',
      subheading:
        'बिना तनाव के लगातार पढ़ाई में सुधार—धैर्यपूर्ण मार्गदर्शन, नियमित संवाद और किफ़ायती शुल्क के साथ।',
      items: [
        {
          id: 'interactive',
          title: 'रोचक और इंटरैक्टिव शिक्षण पद्धति',
          description:
            'मानचित्र, कहानी-आधारित इतिहास, आसान व्याकरण अभ्यास और खुले सवाल-जवाब से पढ़ाई रोचक रहती है ताकि बच्चे बेझिझक पूछ सकें।',
          highlight: 'सक्रिय पढ़ाई',
        },
        {
          id: 'updates',
          title: 'नियमित अभिभावक-शिक्षिका अपडेट',
          description:
            'क्लास टेस्ट और अध्याय रिवीज़न के बाद बच्चे की प्रगति, उपस्थिति और किन विषयों पर अतिरिक्त ध्यान चाहिए—इसकी जानकारी अभिभावकों को मिलती है।',
          highlight: 'सीधा संवाद',
        },
        {
          id: 'fees',
          title: 'किफ़ायती शुल्क संरचना',
          description:
            'बेहाला के आईसीएसई और सीबीएसई परिवारों के लिए सरल, पारदर्शी मासिक शुल्क में व्यक्तिगत मार्गदर्शन—बिना किसी छुपी हुई फीस के।',
          highlight: 'सरल व पारदर्शी',
        },
      ],
    },
    educator: {
      heading: 'शिक्षिका से मिलिए',
      name: 'मोनालिसा देबनाथ',
      credentials: 'एम.ए. (अंग्रेज़ी), बी.एड.',
      role: 'संस्थापक एवं मुख्य शिक्षिका',
      bio: 'अंग्रेज़ी साहित्य में स्नातकोत्तर और बी.एड. प्रशिक्षण के साथ, मोनालिसा देबनाथ एक शांत और प्रोत्साहित करने वाला माहौल देती हैं जहाँ बच्चे रटने के बजाय हर विषय को समझकर सीखते हैं।',
      quote:
        'हर बच्चा अपनी गति से सीखता है। धैर्य, साफ़ बुनियाद और नियमित प्रोत्साहन से आत्मविश्वास अपने आप बढ़ता है।',
      badges: ['एम.ए. (अंग्रेज़ी)', 'बी.एड. योग्यता', 'व्यक्तिगत ध्यान'],
      subjectsTaughtLabel: 'मुख्य विषय',
      boardsLabel: 'बोर्ड',
      boardsValue: 'आईसीएसई और सीबीएसई',
      gradesLabel: 'कक्षाएँ',
      gradesValue: '3 से 10',
      imageAlt:
        'ग्रामर गार्डन की नोटबुक, पेंसिल, चाँदा, ग्लोब और हरे पत्तों का चित्र',
    },
    contact: {
      heading: 'ग्रामर गार्डन पधारें',
      subheading:
        'बैच के समय, विषय संयोजन या नए सत्र में प्रवेश की जानकारी के लिए कॉल करें या व्हाट्सएप पर संदेश भेजें।',
      addressLabel: 'पता',
      addressLine1: '46/11B, बेचाराम चटर्जी रोड',
      addressLine2: 'बेहाला, कोलकाता - 700034',
      landmark: 'न्यू लोकनाथ बाबा मंदिर के पास',
      fullAddressCopy:
        '46/11B, बेचाराम चटर्जी रोड, बेहाला, कोलकाता - 700034 (न्यू लोकनाथ बाबा मंदिर के पास)',
      phoneLabel: 'फ़ोन',
      phoneDisplay: '+91 86172 75205',
      whatsappLabel: 'व्हाट्सएप',
      whatsappDisplay: '+91 76869 31756',
      callCta: 'कॉल करें',
      whatsappCta: 'व्हाट्सएप चैट',
      directionsCta: 'दिशा-निर्देश देखें',
      visitNote: 'आईसीएसई और सीबीएसई कक्षा 3–10 के लिए प्रतिदिन जानकारी उपलब्ध।',
      whatsappPrefill:
        'नमस्ते मैम, मुझे बेहाला स्थित ग्रामर गार्डन में प्रवेश और बैच के समय के बारे में जानकारी चाहिए।',
      copyLabel: 'कॉपी',
      copiedLabel: 'कॉपी हुआ!',
      mapTitle: 'ग्रामर गार्डन का लोकेशन मैप — बेहाला, कोलकाता',
      mapLabel: 'गूगल मैप्स पर हमें खोजें',
    },
    mobileBar: {
      call: 'कॉल करें',
      whatsapp: 'व्हाट्सएप',
      callAria: 'ग्रामर गार्डन को कॉल करें 86172 75205',
      whatsappAria: 'ग्रामर गार्डन से व्हाट्सएप पर बात करें 76869 31756',
    },
    footer: {
      tagline: 'आईसीएसई और सीबीएसई ट्यूशन • कक्षा 3 से 10 • बेहाला, कोलकाता',
      copyright: 'ग्रामर गार्डन। मार्गदर्शन: मोनालिसा देबनाथ, एम.ए. (अंग्रेज़ी), बी.एड.।',
      scrollTopLabel: 'ऊपर जाएँ',
    },
  },
};
