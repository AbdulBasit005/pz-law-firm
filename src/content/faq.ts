export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_CONTENT = {
  seo: {
    title: "Frequently Asked Questions | PZ Law Firm, Islamabad",
    description:
      "Answers to common questions about FBR tax notices, company registration, business structure, trusts, trademarks and enquiries.",
  },
  en: {
    eyebrow: "Frequently Asked Questions",
    h1: "Frequently asked questions",
    intro:
      "Practical answers to common questions on tax notices, company registration, trusts, trademarks and working with our office in Islamabad.",
    ctaHeading: "Have a specific question about your matter?",
    ctaText:
      "Send us a brief note about your tax notice, company filing or registration question, and we will respond within one working day.",
    ctaButton: "Send an enquiry",
    items: [
      {
        question: "Do I need a lawyer to reply to a tax notice?",
        answer:
          "You may reply yourself, but a notice has a deadline and legal consequences. A lawyer can check the grounds, prepare the reply and protect your right to appeal.",
      },
      {
        question: "What should I do first if I receive a notice?",
        answer:
          "Do not ignore it. Note the date and the deadline, collect your documents, and contact us as early as you can. If you need more time, ask for it in writing before the deadline expires.",
      },
      {
        question: "How long does it take to register a company?",
        answer:
          "The time depends on the SECP's processing and on whether your documents are complete. We will give you an estimate when we know your requirements.",
      },
      {
        question: "Which business structure is best for me?",
        answer:
          "It depends on your liability, tax, partners and funding plans. A short discussion of your facts usually settles this.",
      },
      {
        question: "Can I register a trust for a charity or an orphanage?",
        answer:
          "Yes, but the registration route depends on the kind of trust and the law that applies to it. We will advise you on this at the start.",
      },
      {
        question: "How do I register a trademark?",
        answer:
          "You file an application with the Trade Marks Registry for your mark and the relevant class. The Registry examines it, and may raise objections that need a reply within the time given in its notice.",
      },
      {
        question: "How do you charge?",
        answer:
          "We agree the scope and fee with you in writing before we start work.",
      },
      {
        question: "Do you work with clients outside Islamabad?",
        answer:
          "Yes. We can advise by phone, video or email, and appear where the matter requires.",
      },
    ] satisfies FaqItem[],
  },
  ur: {
    eyebrow: "اکثر پوچھے جانے والے سوالات",
    h1: "اکثر پوچھے جانے والے سوالات",
    intro:
      "ٹیکس نوٹسز، کمپنی رجسٹریشن، ٹرسٹ، ٹریڈ مارکس اور اسلام آباد آفس کے ساتھ کام کرنے کے بارے میں عام سوالات کے عملی جوابات۔",
    ctaHeading: "اپنے معاملے کے بارے میں مخصوص سوال ہے؟",
    ctaText:
      "اپنے ٹیکس نوٹس، کمپنی فائلنگ یا رجسٹریشن کے سوال کا مختصر نوٹ بھیجیں، ہم ایک کاروباری دن میں جواب دیں گے۔",
    ctaButton: "پوچھ گچھ بھیجیں",
    items: [
      {
        question: "کیا ٹیکس نوٹس کا جواب دینے کے لیے وکیل ضروری ہے؟",
        answer:
          "آپ خود بھی جواب دے سکتے ہیں، مگر نوٹس کی آخری تاریخ اور قانونی نتائج ہوتے ہیں۔ وکیل بنیادوں کا جائزہ لے کر جواب تیار کر سکتا ہے اور اپیل کے حق کی حفاظت کر سکتا ہے۔",
      },
      {
        question: "نوٹس ملنے پر سب سے پہلے کیا کرنا چاہیے؟",
        answer:
          "اسے نظر انداز نہ کریں۔ تاریخ اور آخری وقت نوٹ کریں، دستاویزات جمع کریں، اور جلد از جلد ہم سے رابطہ کریں۔ اگر زیادہ وقت درکار ہو تو آخری تاریخ ختم ہونے سے پہلے تحریری درخواست دیں۔",
      },
      {
        question: "کمپنی رجسٹر کرانے میں کتنا وقت لگتا ہے؟",
        answer:
          "وقت ایس ای سی پی کے عمل اور دستاویزات کی تکمیل پر منحصر ہے۔ آپ کی ضروریات معلوم ہونے پر ہم تخمینہ بتائیں گے۔",
      },
      {
        question: "میرے لیے کون سا کاروباری ڈھانچہ بہتر ہے؟",
        answer:
          "یہ ذمہ داری، ٹیکس، شراکت داروں اور سرمایہ کاری کے منصوبوں پر منحصر ہے۔ حقائق کی مختصر بات چیت سے عموماً فیصلہ ہو جاتا ہے۔",
      },
      {
        question: "کیا خیراتی ادارے یا یتیم خانے کے لیے ٹرسٹ رجسٹر ہو سکتا ہے؟",
        answer:
          "ہاں، مگر رجسٹریشن کا راستہ ٹرسٹ کی نوعیت اور لاگو قانون پر منحصر ہے۔ شروع میں ہی ہم اس پر مشورہ دیں گے۔",
      },
      {
        question: "ٹریڈ مارک کیسے رجسٹر کرایا جائے؟",
        answer:
          "آپ ٹریڈ مارکس رجسٹری میں اپنے نشان اور متعلقہ کلاس کے لیے درخواست دائر کرتے ہیں۔ رجسٹری جانچ کرتی ہے اور اعتراضات اٹھا سکتی ہے جن کا نوٹس میں دی گئی مدت میں جواب دینا ہوتا ہے۔",
      },
      {
        question: "آپ فیس کیسے لیتے ہیں؟",
        answer:
          "کام شروع کرنے سے پہلے ہم تحریری طور پر دائرہ کار اور فیس طے کرتے ہیں۔",
      },
      {
        question: "کیا آپ اسلام آباد سے باہر کے کلائنٹس کے ساتھ کام کرتے ہیں؟",
        answer:
          "ہاں۔ ہم فون، ویڈیو یا ای میل پر مشورہ دے سکتے ہیں، اور جہاں معاملہ تقاضا کرے وہاں پیش بھی ہو سکتے ہیں۔",
      },
    ] satisfies FaqItem[],
  },
} as const;
