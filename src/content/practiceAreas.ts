import type { FaqItem } from "./faq";

export interface PracticeArea {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string; // < 60 chars
  metaDescription: string; // < 155 chars
  categoryTag:
    | "Tax Advisory & Litigation"
    | "Corporate & Commercial Law"
    | "International Business Services"
    | "Regulatory & AML Compliance";
  intro: string;
  helpItems: string[];
  commonQuestions: FaqItem[];
  urdu: {
    name: string;
    categoryTag: string;
    intro: string;
    helpHeading: string;
    helpItems: string[];
    questionsHeading: string;
    commonQuestions: FaqItem[];
    contactHeading: string;
    contactText: string;
    contactButton: string;
  };
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "income-tax-advisory-and-disputes",
    name: "Income Tax Advisory and Disputes",
    shortName: "Income Tax",
    seoTitle: "Income Tax Lawyer in Islamabad | PZ Law Firm",
    metaDescription:
      "Income tax notices, audits, assessments, recovery stays and appeals before CIR(A), ATIR and the High Court in Islamabad.",
    categoryTag: "Tax Advisory & Litigation",
    intro:
      "We provide income tax return filing, tax planning, FBR notices and replies, tax assessments, audits, appeals and dispute resolution. Our services help individuals and businesses manage their tax obligations and resolve tax-related matters.",
    helpItems: [
      "Income tax return filing and tax planning",
      "Reviewing and replying to FBR notices and audit queries",
      "Tax assessments, audits and dispute resolution",
      "Appeals to the Commissioner (Appeals), the Appellate Tribunal and the High Court",
      "Stay of recovery and bank attachment matters",
    ],
    commonQuestions: [
      {
        question: "What should I check first on an FBR income tax notice?",
        answer:
          "Note the section of the Income Tax Ordinance, 2001 cited in the notice, the tax year involved, the documents requested, and the deadline for your reply. Keep proof of the date and method of service.",
      },
      {
        question: "Can recovery or bank attachment be paused while an appeal is pending?",
        answer:
          "Filing an appeal alone does not automatically stop recovery. Depending on the stage of the order, a separate stay application may be moved before the appellate authority or the High Court.",
      },
      {
        question: "What if the deadline in a notice is too short to gather records?",
        answer:
          "You should apply in writing for an extension of time before the deadline expires, setting out the reason and specifying the time needed.",
      },
    ],
    urdu: {
      name: "انکم ٹیکس مشاورت اور تنازعات",
      categoryTag: "ٹیکس مشاورت و مقدمات",
      intro:
        "ہم انکم ٹیکس ریٹرن فائلنگ، ٹیکس پلاننگ، ایف بی آر نوٹسز و جوابات، ٹیکس اسیسمنٹس، آڈٹس، اپیلیں اور تنازعات کا حل فراہم کرتے ہیں۔ ہماری خدمات افراد اور کاروباری اداروں کو ٹیکس ذمہ داریاں سنبھالنے اور ٹیکس سے متعلق معاملات حل کرنے میں مدد دیتی ہیں۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "انکم ٹیکس ریٹرن فائلنگ اور ٹیکس پلاننگ",
        "ایف بی آر نوٹسز اور آڈٹ سوالات کا جائزہ و تحریری جواب",
        "ٹیکس اسیسمنٹس، آڈٹس اور تنازعات کا حل",
        "کمشنر (اپیلز)، ایپیلیٹ ٹربیونل اور ہائی کورٹ میں اپیلیں",
        "ریکوری روکنے (اسٹے) اور بینک اکاؤنٹ اٹیچمنٹ کے معاملات",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "ایف بی آر کے انکم ٹیکس نوٹس پر سب سے پہلے کیا دیکھنا چاہیے؟",
          answer:
            "نوٹس میں درج انکم ٹیکس آرڈیننس 2001 کی دفعہ، متعلقہ ٹیکس سال، طلب کردہ دستاویزات اور جواب کی آخری تاریخ نوٹ کریں، اور نوٹس موصول ہونے کی تاریخ کا ریکارڈ محفوظ رکھیں۔",
        },
        {
          question: "کیا اپیل دائر ہونے کے بعد ریکوری یا بینک اٹیچمنٹ خود بخود رک جاتی ہے؟",
          answer:
            "صرف اپیل دائر کرنے سے ریکوری خود بخود نہیں رکتی۔ کیس کے مرحلے کے مطابق متعلقہ اپیل فورم یا ہائی کورٹ میں اسٹے کی علیحدہ درخواست دائر کی جا سکتی ہے۔",
        },
        {
          question: "اگر دستاویزات جمع کرنے کے لیے مقررہ وقت کم ہو تو کیا کیا جائے؟",
          answer:
            "آخری تاریخ گزرنے سے پہلے تحریری طور پر مہلت (ایکسٹینشن) کی درخواست جمع کرائیں اور اس کی وجہ بیان کریں۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "اگر آپ کو انکم ٹیکس کا نوٹس موصول ہوا ہے یا پوچھ گچھ درکار ہے تو ہم سے رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
  {
    slug: "sales-tax-and-withholding",
    name: "Sales Tax and Withholding",
    shortName: "Sales Tax",
    seoTitle: "Sales Tax Lawyer in Islamabad | PZ Law Firm",
    metaDescription:
      "Sales tax registration, show-cause replies, audits, withholding compliance, refund claims and appeals under the Sales Tax Act.",
    categoryTag: "Tax Advisory & Litigation",
    intro:
      "We assist businesses with federal and provincial sales tax registration, return filing, withholding tax compliance, notices, audits and appeals. Our services cover FBR, PRA, SRB, KPRA and BRA requirements.",
    helpItems: [
      "Federal and provincial sales tax registration and return filing",
      "Withholding tax compliance and statements",
      "Responding to show-cause notices, audits and recovery action",
      "Appeals under applicable sales tax laws",
      "Refund claims and related disputes (FBR, PRA, SRB, KPRA, BRA)",
    ],
    commonQuestions: [
      {
        question: "What is a sales tax show-cause notice?",
        answer:
          "It is a formal notice alleging a short payment, inadmissible input tax adjustment, or non-filing, giving the taxpayer an opportunity to submit a written explanation and evidence before an assessment order is passed.",
      },
      {
        question: "Do withholding obligations apply even if a business is not profitable?",
        answer:
          "Yes. Withholding tax obligations turn on the nature of the payment and the payer's statutory status as a withholding agent, rather than whether the business made a net profit.",
      },
      {
        question: "Can input tax or sales tax refund disputes be appealed?",
        answer:
          "Adverse orders rejecting input tax adjustments or refund claims are generally appealable under the Sales Tax Act, 1990 within the statutory limitation period.",
      },
    ],
    urdu: {
      name: "سیلز ٹیکس اور ودہولڈنگ",
      categoryTag: "ٹیکس مشاورت و مقدمات",
      intro:
        "ہم کاروباری اداروں کو وفاقی اور صوبائی سیلز ٹیکس رجسٹریشن، ریٹرن فائلنگ، ودہولڈنگ ٹیکس تعمیل، نوٹسز، آڈٹس اور اپیلوں میں مدد دیتے ہیں۔ ہماری خدمات ایف بی آر، پی آر اے، ایس آر بی، کے پی آر اے اور بی آر اے کے تقاضوں کا احاطہ کرتی ہیں۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "وفاقی و صوبائی سیلز ٹیکس رجسٹریشن اور ریٹرن فائلنگ",
        "ودہولڈنگ ٹیکس کی تعمیل اور اسٹیٹمنٹس",
        "شوکاز نوٹسز، آڈٹس اور ریکوری کارروائی کا جواب دینا",
        "قابلِ اطلاق سیلز ٹیکس قوانین کے تحت اپیلیں",
        "ریفنڈ کلیمز اور متعلقہ تنازعات (ایف بی آر، پی آر اے، ایس آر بی، کے پی آر اے، بی آر اے)",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "سیلز ٹیکس کا شوکاز نوٹس کیا ہوتا ہے؟",
          answer:
            "یہ ایک باضابطہ نوٹس ہوتا ہے جس میں کم ادائیگی، ان پٹ ٹیکس ایڈجسٹمنٹ یا ریٹرن جمع نہ کرانے کے حوالے سے وضاحت طلب کی جاتی ہے تاکہ آرڈر پاس ہونے سے پہلے آپ اپنا موقف اور شواہد پیش کر سکیں۔",
        },
        {
          question: "کیا کاروبار کو منافع نہ ہونے کی صورت میں بھی ودہولڈنگ کے تقاضے لاگو ہوتے ہیں؟",
          answer:
            "جی ہاں۔ ودہولڈنگ ٹیکس کی ذمہ داری ادائیگی کی نوعیت اور قانونی حیثیت پر منحصر ہوتی ہے، نہ کہ کاروبار کے خالص منافع پر۔",
        },
        {
          question: "کیا ان پٹ ٹیکس یا ریفنڈ مسترد ہونے کے خلاف اپیل کی جا سکتی ہے؟",
          answer:
            "ان پٹ ٹیکس ایڈجسٹمنٹ یا ریفنڈ مسترد کرنے کے احکامات کے خلاف عام طور پر سیلز ٹیکس ایکٹ 1990 کے تحت مقررہ مدت میں اپیل کی جا سکتی ہے۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "سیلز ٹیکس رجسٹریشن، آڈٹ یا شوکاز نوٹس کے حوالے سے رہنمائی کے لیے پیغام بھیجیں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
  {
    slug: "company-incorporation-and-compliance",
    name: "Company Incorporation and Compliance",
    shortName: "Company Incorporation",
    seoTitle: "Company Registration Lawyer in Islamabad | PZ Law Firm",
    metaDescription:
      "SECP company incorporation, memoranda and articles, annual returns, AGMs, statutory registers and corporate filings in Islamabad.",
    categoryTag: "Corporate & Commercial Law",
    intro:
      "We incorporate companies with the SECP and keep them compliant afterwards, so that filings are made on time and records are in order.",
    helpItems: [
      "Incorporating private limited and single-member companies",
      "Drafting memoranda, articles and shareholder agreements",
      "Annual returns, AGMs and statutory registers",
      "Changes in directors, shares and registered office",
      "Winding up and strike-off",
    ],
    commonQuestions: [
      {
        question: "What is the difference between a private limited company and an SMC?",
        answer:
          "A single-member company (SMC) has one shareholder and one director, whereas a standard private limited company requires at least two shareholders and two directors. Both have separate legal personality under the Companies Act, 2017.",
      },
      {
        question: "Do newly incorporated companies still have yearly SECP filings?",
        answer:
          "Yes. After incorporation, companies must maintain statutory registers, prepare annual accounts, hold AGMs where required, and file annual returns or change forms with the SECP within statutory timelines.",
      },
      {
        question: "How are changes in directors or registered office recorded?",
        answer:
          "Such changes require board or member resolutions as applicable and must be notified to the SECP on the prescribed forms within the statutory period.",
      },
    ],
    urdu: {
      name: "کمپنی کی رجسٹریشن اور تعمیل",
      categoryTag: "کارپوریٹ و کمرشل قانون",
      intro:
        "ہم ایس ای سی پی (SECP) کے ساتھ کمپنیوں کی رجسٹریشن کرتے ہیں اور بعد ازاں قانونی تقاضوں کی تکمیل یقینی بناتے ہیں تاکہ فائلنگ بروقت اور ریکارڈ درست رہے۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "پرائیویٹ لمیٹڈ اور سنگل ممبر کمپنیوں کی تشکیل",
        "میمورنڈم، آرٹیکلز آف ایسوسی ایشن اور شیئر ہولڈر معاہدوں کی تیاری",
        "سالانہ ریٹرنز، سالانہ جنرل میٹنگ (AGM) اور قانونی رجسٹرز",
        "ڈائریکٹرز، شیئرز اور رجسٹرڈ آفس میں تبدیلیاں",
        "کمپنی کی بندش (وائنڈنگ اپ) اور اسٹرک آف",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "پرائیویٹ لمیٹڈ کمپنی اور سنگل ممبر کمپنی (SMC) میں کیا فرق ہے؟",
          answer:
            "سنگل ممبر کمپنی میں ایک ہی شیئر ہولڈر اور ایک ڈائریکٹر ہوتا ہے، جبکہ عام پرائیویٹ لمیٹڈ کمپنی میں کم از کم دو شیئر ہولڈرز اور دو ڈائریکٹرز ضروری ہیں۔ کمپنیز ایکٹ 2017 کے تحت دونوں کی علیحدہ قانونی حیثیت ہوتی ہے۔",
        },
        {
          question: "کیا نئی رجسٹرڈ کمپنی کے لیے بھی سالانہ ایس ای سی پی فائلنگ ضروری ہے؟",
          answer:
            "جی ہاں۔ رجسٹریشن کے بعد کمپنی کو قانونی رجسٹر برقرار رکھنے، سالانہ حسابات تیار کرنے، اے جی ایم منعقد کرنے اور مقررہ وقت میں سالانہ ریٹرنز جمع کرانے ہوتے ہیں۔",
        },
        {
          question: "ڈائریکٹرز یا رجسٹرڈ آفس کی تبدیلی کیسے ریکارڈ کی جاتی ہے؟",
          answer:
            "اس کے لیے متعلقہ بورڈ یا ممبرز کی قرارداد منظور کی جاتی ہے اور مقررہ مدت کے اندر ایس ای سی پی میں متعلقہ فارم جمع کرانا ضروری ہوتا ہے۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "کمپنی رجسٹریشن یا ایس ای سی پی فائلنگ کے لیے رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
  {
    slug: "business-setup-and-structuring",
    name: "Business Setup and Structuring",
    shortName: "Business Setup",
    seoTitle: "Business Setup Lawyer in Islamabad | PZ Law Firm",
    metaDescription:
      "Guidance on sole proprietorships, partnerships, LLPs and companies in Pakistan, partnership deeds, FBR registrations and contracts.",
    categoryTag: "Corporate & Commercial Law",
    intro:
      "The structure you choose affects your liability, your tax and your future funding. We help you choose between a sole proprietorship, a partnership or AOP, a limited liability partnership and a company, and register it correctly.",
    helpItems: [
      "Choosing the right business structure",
      "Partnership deeds and founders' agreements",
      "NTN, sales tax and other registrations",
      "Foreign investment and joint ventures",
      "Commercial contracts for startups and small businesses",
    ],
    commonQuestions: [
      {
        question: "When should founders choose a private limited company over a partnership?",
        answer:
          "A private limited company is usually considered when founders need limited personal liability, plan to bring in outside investors, or require clear share transfer and governance rules.",
      },
      {
        question: "Is a written partnership deed necessary for an AOP?",
        answer:
          "Yes. A written partnership deed records capital contributions, profit-sharing ratios, partner authority, and exit or dispute mechanisms, and is required for firm registration and FBR tax registration.",
      },
      {
        question: "Can a sole proprietorship later be converted into a company?",
        answer:
          "Yes, businesses often begin as sole proprietorships and later incorporate a company to take over operations, contracts and assets, though planning early reduces transfer friction.",
      },
    ],
    urdu: {
      name: "کاروباری سیٹ اپ اور ساخت",
      categoryTag: "کارپوریٹ و کمرشل قانون",
      intro:
        "کاروباری ڈھانچے کا انتخاب آپ کی ذاتی ذمہ داری، ٹیکس اور مستقبل کی سرمایہ کاری پر اثر ڈالتا ہے۔ ہم آپ کو سول پروپرائٹر شپ، پارٹنرشپ (AOP)، ایل ایل پی اور کمپنی میں سے موزوں انتخاب اور درست رجسٹریشن میں مدد دیتے ہیں۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "درست کاروباری ڈھانچے کا انتخاب",
        "پارٹنرشپ ڈیڈ اور بانیوں کے معاہدے (Founders' Agreements)",
        "این ٹی این (NTN)، سیلز ٹیکس اور دیگر ضروری رجسٹریشنز",
        "غیر ملکی سرمایہ کاری اور جوائنٹ وینچرز",
        "اسٹارٹ اپس اور چھوٹے کاروباروں کے لیے تجارتی معاہدے",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "پارٹنرشپ کے بجائے پرائیویٹ لمیٹڈ کمپنی کب منتخب کرنی چاہیے؟",
          answer:
            "جب کاروبار کے بانی ذاتی ذمہ داری کو محدود رکھنا چاہیں، بیرونی سرمایہ کاری حاصل کرنے کا ارادہ رکھتے ہوں یا شیئرز کی منتقلی اور گورننس کے واضح قواعد چاہتے ہوں تو کمپنی بہتر ڈھانچہ ہو سکتا ہے۔",
        },
        {
          question: "کیا پارٹنرشپ (AOP) کے لیے تحریری معاہدہ ضروری ہے؟",
          answer:
            "جی ہاں۔ تحریری پارٹنرشپ ڈیڈ میں سرمایہ، منافع کی تقسیم، اختیارات اور علیحدگی کی شرائط درج ہوتی ہیں اور یہ فرم و ایف بی آر رجسٹریشن کے لیے درکار ہوتی ہے۔",
        },
        {
          question: "کیا سول پروپرائٹر شپ کو بعد میں کمپنی میں تبدیل کیا جا سکتا ہے؟",
          answer:
            "جی ہاں، کئی کاروبار سول پروپرائٹر شپ سے شروع ہو کر بعد میں کمپنی بناتے ہیں، تاہم ابتدا ہی میں درست منصوبہ بندی منتقلی کے مسائل کم کرتی ہے۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "نیا کاروبار شروع کرنے یا ڈھانچے کے انتخاب پر پوچھ گچھ کے لیے رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
  {
    slug: "international-company-formation",
    name: "International Company Formation",
    shortName: "International Formation",
    seoTitle: "International Company Formation | PZ Law Firm Islamabad",
    metaDescription:
      "International business setup including UK company formation, overseas structuring and related corporate documentation and compliance.",
    categoryTag: "International Business Services",
    intro:
      "We assist clients with international business setup, including UK company formation, overseas business structuring and related corporate documentation and compliance matters.",
    helpItems: [
      "UK private limited company (Ltd) and LLP formation guidance",
      "Overseas business structuring and vehicle selection notes",
      "Name availability checks and incorporation document preparation",
      "Registered office, director particulars and beneficial ownership notes",
      "Cross-border documentation and first-year compliance reminders",
    ],
    commonQuestions: [
      {
        question: "Is an LLC the usual UK company form?",
        answer:
          "No. In the UK the common limited vehicles are a private limited company (Ltd) and a limited liability partnership (LLP). LLC is terminology used mainly for entities in other jurisdictions (for example the United States). We help you compare liability, governance, banking and reporting implications before you choose.",
      },
      {
        question: "Can a Pakistan resident form a UK company?",
        answer:
          "Yes, non-UK residents commonly incorporate UK companies, subject to identity, address and beneficial ownership information requirements, and any banking or tax rules that apply to the directors and shareholders. We guide you through the paperwork and disclosure steps.",
      },
      {
        question: "What information is usually needed to start incorporation?",
        answer:
          "Proposed company name, business activity, registered office arrangements, director details with identification documents, share structure, and beneficial ownership particulars. Exact requirements depend on the jurisdiction and vehicle chosen.",
      },
    ],
    urdu: {
      name: "بین الاقوامی کمپنی فارمیشن",
      categoryTag: "بین الاقوامی کاروباری خدمات",
      intro:
        "ہم موکلین کو بین الاقوامی کاروباری سیٹ اپ میں مدد دیتے ہیں، بشمول یو کے کمپنی فارمیشن، بیرون ملک کاروباری سٹرکچرنگ اور متعلقہ کارپوریٹ دستاویزات و تعمیل۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "یو کے پرائیویٹ لمیٹڈ کمپنی (Ltd) اور ایل ایل پی فارمیشن کی رہنمائی",
        "بیرون ملک کاروباری سٹرکچرنگ اور قانونی ڈھانچے کے انتخاب پر نوٹس",
        "نام کی دستیابی اور انکارپوریشن دستاویزات کی تیاری",
        "رجسٹرڈ آفس، ڈائریکٹر تفصیلات اور حقیقی ملکیت کے نوٹس",
        "کراس بارڈر دستاویزات اور پہلے سال کی تعمیل کی یاددہانیاں",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "کیا یو کے میں عام کمپنی فارم ایل ایل سی ہے؟",
          answer:
            "نہیں۔ برطانیہ میں عام محدود ذمہ داری والے ڈھانچے پرائیویٹ لمیٹڈ کمپنی (Ltd) اور لمیٹڈ لائبلٹی پارٹنرشپ (LLP) ہیں۔ ایل ایل سی زیادہ تر دیگر دائرہ ہائے اختیار (مثلاً امریکہ) کی اصطلاح ہے۔ انتخاب سے پہلے ہم ذمہ داری، گورننس، بینکنگ اور رپورٹنگ کے اثرات کا موازنہ کرتے ہیں۔",
        },
        {
          question: "کیا پاکستان کا رہائشی یو کے کمپنی بنا سکتا ہے؟",
          answer:
            "جی ہاں، غیر برطانوی رہائشی اکثر یو کے کمپنیاں رجسٹر کرواتے ہیں، بشرطیکہ شناخت، پتہ اور حقیقی ملکیت کی معلومات اور ڈائریکٹرز/شیئر ہولڈرز پر لاگو بینکنگ یا ٹیکس قواعد پورا کیے جائیں۔ ہم دستاویزات اور افشاء کے مراحل میں رہنمائی کرتے ہیں۔",
        },
        {
          question: "انکارپوریشن شروع کرنے کے لیے عام طور پر کیا معلومات درکار ہوتی ہیں؟",
          answer:
            "مجوزہ کمپنی کا نام، کاروباری سرگرمی، رجسٹرڈ آفس کا انتظام، ڈائریکٹر کی تفصیلات مع شناختی دستاویزات، شیئر ساخت، اور حقیقی ملکیت کی تفصیلات۔ درست تقاضے منتخب دائرہ اختیار اور ڈھانچے پر منحصر ہوتے ہیں۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "بین الاقوامی کمپنی فارمیشن پر پوچھ گچھ کے لیے رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
  {
    slug: "trusts-non-profits-and-charities",
    name: "Trusts, Non-Profits and Charities",
    shortName: "Trusts & Non-Profits",
    seoTitle: "Trust & Non-Profit Lawyer in Islamabad | PZ Law Firm",
    metaDescription:
      "Drafting trust deeds under the Islamabad Capital Territory Trust Act, 2020, registration, trustee duties and tax exemption advice.",
    categoryTag: "Regulatory & AML Compliance",
    intro:
      "We help you create trusts and non-profit organisations that meet the legal requirements and keep their records in order.",
    helpItems: [
      "Drafting trust deeds under the Islamabad Capital Territory Trust Act, 2020",
      "Registration with the competent authority",
      "Trustee duties, accounts and audit compliance",
      "Advice on charitable status and tax exemption",
      "Appointment and replacement of trustees",
    ],
    commonQuestions: [
      {
        question: "Which law governs trust registration in Islamabad?",
        answer:
          "Trusts in the Islamabad Capital Territory are governed by the Islamabad Capital Territory Trust Act, 2020, and applications are submitted to the Directorate of Labour and Industries, ICT.",
      },
      {
        question: "Should a charity register as a trust or a Section 42 non-profit company?",
        answer:
          "The right vehicle depends on governance needs, donor requirements, operational scale and applicable regulatory regimes. We advise on the distinction before drafting constitutional documents.",
      },
      {
        question: "What ongoing obligations apply to trustees in Islamabad?",
        answer:
          "Under the 2020 Act, trustees must maintain proper accounts, have them audited annually by an independent auditor, file annual financial reports, and retain trust and beneficiary records for at least five years.",
      },
    ],
    urdu: {
      name: "ٹرسٹ، این پی اوز اور فلاحی ادارے",
      categoryTag: "ریگولیٹری و اے ایم ایل تعمیل",
      intro:
        "ہم آپ کو ایسے ٹرسٹ اور غیر منافع بخش ادارے قائم کرنے میں مدد دیتے ہیں جو قانونی تقاضوں پر پورے اتریں اور ان کا ریکارڈ باقاعدگی سے مرتب رہے۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "اسلام آباد کیپٹل ٹیریٹری ٹرسٹ ایکٹ 2020 کے تحت ٹرسٹ ڈیڈ کی تیاری",
        "مجاز اتھارٹی کے پاس ٹرسٹ کی رجسٹریشن",
        "ٹرسٹیز کی ذمہ داریاں، حسابات اور سالانہ آڈٹ کی تعمیل",
        "فلاحی حیثیت اور ٹیکس استثنیٰ پر مشاورت",
        "ٹرسٹیز کی تقرری اور تبدیلی سے متعلق امور",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "اسلام آباد میں ٹرسٹ کی رجسٹریشن کس قانون کے تحت ہوتی ہے؟",
          answer:
            "اسلام آباد کیپٹل ٹیریٹری میں ٹرسٹس کی رجسٹریشن اسلام آباد کیپٹل ٹیریٹری ٹرسٹ ایکٹ 2020 کے تحت ڈائریکٹوریٹ آف لیبر اینڈ انڈسٹریز میں کی جاتی ہے۔",
        },
        {
          question: "فلاحی ادارے کے لیے ٹرسٹ بہتر ہے یا سیکشن 42 غیر منافع بخش کمپنی؟",
          answer:
            "اس کا انحصار ادارے کے مقاصد، گورننس کے ڈھانچے، عطیات کے نظام اور متعلقہ ریگولیٹری قواعد پر ہوتا ہے۔ دستاویزات کی تیاری سے پہلے اس کا جائزہ لیا جاتا ہے۔",
        },
        {
          question: "اسلام آباد میں ٹرسٹیز پر کون سی مستقل ذمہ داریاں عائد ہوتی ہیں؟",
          answer:
            "2020 کے ایکٹ کے تحت ٹرسٹیز کو باقاعدہ حسابات رکھنا، ہر سال آزاد آڈیٹر سے آڈٹ کرانا، سالانہ مالیاتی رپورٹ جمع کرانا اور کم از کم پانچ سال تک ریکارڈ محفوظ رکھنا ضروری ہے۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "ٹرسٹ یا غیر منافع بخش ادارے کے قیام پر پوچھ گچھ کے لیے رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
  {
    slug: "trademarks-and-intellectual-property",
    name: "Trademarks and Intellectual Property",
    shortName: "Trademarks & IP",
    seoTitle: "Trademark Registration Lawyer Islamabad | PZ Law Firm",
    metaDescription:
      "Trademark searches, IPO-Pakistan filings, objection replies, opposition proceedings, renewals and brand protection in Islamabad.",
    categoryTag: "Regulatory & AML Compliance",
    intro:
      "Your brand is a business asset. We help you search, register and protect your trademark, and respond to objections.",
    helpItems: [
      "Trademark search and filing with the Trade Marks Registry",
      "Replying to examination objections and notices",
      "Opposition and cancellation proceedings",
      "Renewals, assignments and changes of address",
      "Licensing and brand-protection advice",
    ],
    commonQuestions: [
      {
        question: "Why conduct a trademark search before filing?",
        answer:
          "A prior search identifies identical or confusingly similar marks in the relevant class, helping assess registration prospects and reduce the risk of objections or oppositions.",
      },
      {
        question: "What happens if the Trade Marks Registry issues an objection notice?",
        answer:
          "An examination objection under section 27 of the Trade Marks Ordinance, 2001 is not a final refusal. You normally have two months from the date of issue (extendable via Form TM-56 within statutory limits) to submit a written reply.",
      },
      {
        question: "How long does a trademark registration last in Pakistan?",
        answer:
          "A registered trademark is initially valid for ten years from the filing date and may be renewed for successive ten-year periods upon payment of renewal fees.",
      },
    ],
    urdu: {
      name: "ٹریڈ مارکس اور انٹلیکچوئل پراپرٹی",
      categoryTag: "ریگولیٹری و اے ایم ایل تعمیل",
      intro:
        "آپ کا برانڈ آپ کے کاروبار کا اہم اثاثہ ہے۔ ہم ٹریڈ مارک کی تلاش، رجسٹریشن، تحفظ اور سرکاری اعتراضات کے جواب میں آپ کی مدد کرتے ہیں۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "ٹریڈ مارکس رجسٹری میں سرچ اور درخواست جمع کرانا",
        "جانچ کے دوران اٹھائے گئے اعتراضات اور نوٹسز کا جواب دینا",
        "مخالفت (Opposition) اور منسوخی کی کارروائیاں",
        "تجدید (Renewals)، انتقالِ حقوق (Assignments) اور پتے کی تبدیلی",
        "لائسنسنگ اور برانڈ کے تحفظ سے متعلق مشاورت",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "درخواست دینے سے پہلے ٹریڈ مارک سرچ کیوں ضروری ہے؟",
          answer:
            "پہلے سے سرچ کرنے سے متعلقہ کلاس میں ملتے جلتے یا یکساں نشانات کا علم ہو جاتا ہے، جس سے اعتراضات یا مخالفت کے امکانات کا اندازہ لگانے میں مدد ملتی ہے۔",
        },
        {
          question: "اگر ٹریڈ مارکس رجسٹری اعتراض کا نوٹس بھیجے تو کیا ہوتا ہے؟",
          answer:
            "سیکشن 27 کے تحت اعتراض حتمی مستردگی نہیں ہوتا۔ عام طور پر نوٹس جاری ہونے کی تاریخ سے دو ماہ کے اندر (یا مقررہ توسیع کے ساتھ) تحریری جواب جمع کرانا ہوتا ہے۔",
        },
        {
          question: "پاکستان میں ٹریڈ مارک کی رجسٹریشن کتنے عرصے کے لیے مؤثر رہتی ہے؟",
          answer:
            "رجسٹرڈ ٹریڈ مارک ابتدائی طور پر درخواست کی تاریخ سے دس سال کے لیے مؤثر ہوتا ہے اور مقررہ فیس کے ساتھ ہر دس سال بعد تجدید کرایا جا سکتا ہے۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "ٹریڈ مارک رجسٹریشن یا اعتراض کے نوٹس کے حوالے سے رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
  {
    slug: "regulatory-compliance-and-aml",
    name: "Regulatory Compliance and AML",
    shortName: "Regulatory & AML",
    seoTitle: "Corporate Compliance & AML in Islamabad | PZ Law Firm",
    metaDescription:
      "Beneficial-ownership records, AML/CFT compliance policies, regulator query responses and compliance calendars in Islamabad.",
    categoryTag: "Regulatory & AML Compliance",
    intro:
      "Regulators now expect businesses and professionals to maintain proper records and know who controls them. We help you put suitable systems in place.",
    helpItems: [
      "Beneficial-ownership and control information",
      "Policies and records for AML and counter-terrorist financing compliance",
      "Responding to regulator queries and inspections",
      "Compliance calendars for companies and trusts",
    ],
    commonQuestions: [
      {
        question: "Why do companies and trusts need beneficial-ownership records?",
        answer:
          "Statutory and regulatory frameworks in Pakistan require entities to identify and record the natural persons who ultimately own or control them, and to furnish updated information to regulators when required.",
      },
      {
        question: "What does an internal AML/CFT compliance framework include?",
        answer:
          "Depending on the sector, it typically includes customer due diligence procedures, risk assessment records, beneficial-ownership verification, staff awareness and record-retention protocols.",
      },
      {
        question: "How should an organisation respond to a regulator inspection or query?",
        answer:
          "Respond within the stated timeframe with organised statutory registers, written policies and accurate supporting records, addressing each query systematically.",
      },
    ],
    urdu: {
      name: "ریگولیٹری تعمیل اور اے ایم ایل (AML)",
      categoryTag: "ریگولیٹری و اے ایم ایل تعمیل",
      intro:
        "ریگولیٹرز اب کاروباری اداروں اور پیشہ ور افراد سے توقع رکھتے ہیں کہ وہ مکمل ریکارڈ برقرار رکھیں اور حقیقی ملکیت و کنٹرول کی معلومات رکھیں۔ ہم موزوں نظام قائم کرنے میں آپ کی مدد کرتے ہیں۔",
      helpHeading: "ہم کس طرح مدد کر سکتے ہیں",
      helpItems: [
        "حقیقی ملکیت (Beneficial Ownership) اور کنٹرول سے متعلق ریکارڈ",
        "اینٹی منی لانڈرنگ (AML) اور انسدادِ دہشت گردی مالیات کی پالیسیاں اور ریکارڈ",
        "ریگولیٹری استفسارات اور معائنوں کا جواب دینا",
        "کمپنیوں اور ٹرسٹس کے لیے سالانہ تعمیل کیلنڈر",
      ],
      questionsHeading: "عام سوالات",
      commonQuestions: [
        {
          question: "کمپنیوں اور ٹرسٹس کے لیے حقیقی ملکیت کا ریکارڈ کیوں ضروری ہے؟",
          answer:
            "قانونی اور ریگولیٹری تقاضوں کے تحت اداروں کو ان افراد کی شناخت اور ریکارڈ رکھنا ضروری ہے جو حتمی طور پر ادارے کے مالک یا کنٹرولر ہوں، اور طلب کرنے پر یہ معلومات فراہم کرنا ہوتی ہیں۔",
        },
        {
          question: "اندرونی اے ایم ایل (AML/CFT) فریم ورک میں کیا شامل ہوتا ہے؟",
          answer:
            "شعبے کی نوعیت کے مطابق اس میں کلائنٹ کی تصدیق (CDD)، رسک اسیسمنٹ، حقیقی ملکیت کی جانچ اور ریکارڈ محفوظ رکھنے کے واضح طریقے شامل ہوتے ہیں۔",
        },
        {
          question: "ریگولیٹر کے معائنے یا سوالنامے کا جواب کیسے دیا جائے؟",
          answer:
            "مقررہ وقت کے اندر منظم قانونی رجسٹرز، تحریری پالیسیوں اور مستند شواہد کے ساتھ ہر سوال کا واضح جواب جمع کرایا جانا چاہیے۔",
        },
      ],
      contactHeading: "اس شعبے کے بارے میں رابطہ کریں",
      contactText:
        "ریگولیٹری تعمیل یا اے ایم ایل ریکارڈ کے حوالے سے رہنمائی کے لیے رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔",
      contactButton: "پوچھ گچھ بھیجیں",
    },
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeArea | undefined {
  return PRACTICE_AREAS.find((area) => area.slug === slug);
}
