export interface ResourceChecklist {
  id: string;
  title: string;
  category: string;
  description: string;
  practiceAreaSlug: string;
  statusNote: string;
  fileName: string;
  items: string[];
}

export const RESOURCES_CONTENT = {
  seo: {
    title: "Legal Checklists and Resources | PZ Law Firm, Islamabad",
    description:
      "Free informational checklists from PZ Law Firm for FBR tax notices, SECP company filings, business setup, trusts and trademarks.",
  },
  en: {
    eyebrow: "Resources",
    h1: "Resources and checklists",
    intro:
      "Practical, plain-language checklists to help you prepare documents before a filing, deadline or consultation. These checklists are for general information only and do not constitute legal advice.",
    downloadChecklist: "Download checklist (.txt)",
    hidePreview: "Hide preview",
    previewItems: "Preview items",
    relatedService: "Related service",
    ctaHeading: "Need assistance reviewing your documents?",
    ctaText:
      "Once you have gathered your papers, send us a brief summary and we will respond within one working day.",
    ctaButton: "Request a consultation",
    emailSignup: {
      heading: "Receive checklist updates and legal notes",
      description:
        "Leave your email address to receive updated checklists and informational summaries when tax or corporate rules change.",
      emailLabel: "Email address",
      emailPlaceholder: "you@company.pk",
      consentLabel:
        "I understand that subscribing provides general informational updates only and does not create a lawyer-client relationship.",
      buttonText: "Subscribe for updates",
      submitting: "Submitting...",
      successMessage:
        "Thank you. Your subscription request has been sent to PZ Law Firm for checklist and legal update notifications.",
      emailError: "Please enter a valid email address.",
      consentError: "Please tick the confirmation box before subscribing.",
      genericError: "Something went wrong. Please try again.",
    },
  },
  ur: {
    eyebrow: "وسائل",
    h1: "وسائل اور چیک لسٹس",
    intro:
      "فائلنگ، آخری تاریخ یا مشاورت سے پہلے دستاویزات تیار کرنے کے لیے سادہ زبان میں عملی چیک لسٹس۔ یہ صرف عمومی معلومات ہیں اور قانونی مشورہ نہیں۔",
    downloadChecklist: "چیک لسٹ ڈاؤن لوڈ کریں (.txt)",
    hidePreview: "پیش نظارہ چھپائیں",
    previewItems: "آئٹمز دیکھیں",
    relatedService: "متعلقہ خدمت",
    ctaHeading: "دستاویزات کے جائزے میں مدد چاہیے؟",
    ctaText:
      "کاغذات جمع کر لینے کے بعد مختصر خلاصہ بھیجیں، ہم ایک کاروباری دن میں جواب دیں گے۔",
    ctaButton: "مشاورت کی درخواست کریں",
    emailSignup: {
      heading: "چیک لسٹ اپڈیٹس اور قانونی نوٹس حاصل کریں",
      description:
        "ٹیکس یا کارپوریٹ قواعد بدلنے پر تازہ چیک لسٹس اور معلوماتی خلاصے حاصل کرنے کے لیے اپنا ای میل دیں۔",
      emailLabel: "ای میل ایڈریس",
      emailPlaceholder: "you@company.pk",
      consentLabel:
        "میں سمجھتا/سمجھتی ہوں کہ سبسکرپشن صرف عمومی معلوماتی اپڈیٹس دیتی ہے اور وکیل-موکل کا تعلق نہیں بناتی۔",
      buttonText: "اپڈیٹس کے لیے سبسکرایب کریں",
      submitting: "جمع ہو رہا ہے...",
      successMessage:
        "شکریہ۔ آپ کی سبسکرپشن درخواست پی زیڈ لاء فرم کو چیک لسٹ اور قانونی اپڈیٹ نوٹیفکیشنز کے لیے بھیج دی گئی ہے۔",
      emailError: "براہِ کرم درست ای میل ایڈریس درج کریں۔",
      consentError: "سبسکرائب کرنے سے پہلے تصدیقی باکس کو ٹک کریں۔",
      genericError: "کچھ غلط ہو گیا۔ دوبارہ کوشش کریں۔",
    },
  },
  checklists: [
    {
      id: "fbr-notice-checklist",
      title: "FBR Notice First-Response Checklist",
      category: "Tax Notices and Appeals",
      description:
        "What to verify and gather in the first 48 hours after receiving an income tax or sales tax notice from the FBR.",
      practiceAreaSlug: "income-tax-advisory-and-disputes",
      statusNote: "Reviewed 4 December 2026 against the Income Tax Ordinance, 2001 and Sales Tax Act, 1990.",
      fileName: "pz-law-firm-fbr-notice-checklist.txt",
      items: [
        "Record the exact date and mode of service (IRIS portal, post, courier, email); retain envelope or screenshot.",
        "Note the issuing officer's designation, notice number, and date of issue.",
        "Identify the statutory section cited (e.g., amendment, audit, show-cause, or recovery).",
        "Note the tax year or tax period covered and the exact reply or hearing deadline.",
        "Collect the filed return, wealth statement or sales tax return for that period.",
        "Gather bank statements, withholding certificates, invoices, contracts, and prior departmental correspondence.",
        "If more time is needed, prepare a written extension request before the deadline expires.",
      ],
    },
    {
      id: "secp-annual-compliance-checklist",
      title: "Private Limited Company Annual Compliance Checklist",
      category: "Business and Companies",
      description:
        "Key yearly records, AGM steps, and SECP filing milestones under the Companies Act, 2017.",
      practiceAreaSlug: "company-incorporation-and-compliance",
      statusNote: "Reviewed 4 December 2026 against the Companies Act, 2017 and current SECP eServices practice.",
      fileName: "pz-law-firm-secp-compliance-checklist.txt",
      items: [
        "Confirm the company's financial year-end (commonly 30 June) and statutory audit requirement.",
        "Prepare annual financial statements (balance sheet, profit and loss account, and notes).",
        "Issue proper notice and circulate accounts before holding the Annual General Meeting (AGM).",
        "Record AGM and board proceedings in written minutes.",
        "File the annual return (Form A / Form B or confirmation of no change where applicable) with the SECP.",
        "Report event-driven changes promptly (Form 29 for directors/officers, registered office changes, share transfers).",
        "Keep statutory registers (members, directors, charges, minutes) updated at the registered office.",
      ],
    },
    {
      id: "business-structure-checklist",
      title: "Business Setup & Structuring Preparation Checklist",
      category: "Business and Companies",
      description:
        "Questions and documents to prepare when choosing between a sole proprietorship, partnership/AOP, LLP, or company.",
      practiceAreaSlug: "business-setup-and-structuring",
      statusNote: "Reviewed 4 December 2026 for sole proprietorship, partnership/AOP, LLP and private company setups.",
      fileName: "pz-law-firm-business-setup-checklist.txt",
      items: [
        "List all founders/partners, their CNIC/passport details, and proposed ownership percentages.",
        "Define decision-making authority, capital contributions, and exit terms.",
        "Assess commercial liability exposure and whether outside investment is planned.",
        "Prepare three proposed business or company names in order of preference.",
        "Confirm registered office address and principal line of business.",
        "Identify required registrations (FBR NTN, sales tax if applicable, SECP, or Registrar of Firms).",
      ],
    },
    {
      id: "ict-trust-checklist",
      title: "Islamabad Trust Registration Checklist (2020 Act)",
      category: "Trusts and Non-Profits",
      description:
        "Core elements and trustee records required when preparing an application under the ICT Trust Act, 2020.",
      practiceAreaSlug: "trusts-non-profits-and-charities",
      statusNote: "Reviewed 4 December 2026 against the ICT Trust Act, 2020 and Directorate of Labour and Industries, ICT practice.",
      fileName: "pz-law-firm-ict-trust-checklist.txt",
      items: [
        "Confirm the lawful purpose of the trust and verify whether another charity or waqf regime applies.",
        "Identify the author of the trust, each natural-person trustee, and identifiable natural-person beneficiaries.",
        "Describe the initial trust property (movable transfer declaration or registered instrument for immovable property).",
        "Prepare trustee affidavits confirming understanding of duties under the 2020 Act.",
        "Compile identification and beneficial-control particulars for submission to the Directorate of Labour and Industries, ICT.",
        "Include successor trustee and revocation provisions in the draft trust deed.",
      ],
    },
    {
      id: "trademark-objection-checklist",
      title: "Trademark Objection Response Checklist",
      category: "Trademarks and IP",
      description:
        "Steps and evidence to compile after receiving an examination notice under the Trade Marks Ordinance, 2001.",
      practiceAreaSlug: "trademarks-and-intellectual-property",
      statusNote: "Reviewed 4 December 2026 against the Trade Marks Ordinance, 2001 and Trade Marks Rules (including Form TM-56 practice).",
      fileName: "pz-law-firm-trademark-objection-checklist.txt",
      items: [
        "Note the application number, class, date of issue, and statutory reply deadline on the notice.",
        "List each ground of objection cited by the examiner (distinctiveness, descriptiveness, earlier mark, or formal defect).",
        "Gather dated evidence of prior commercial use (invoices, packaging, advertising, website printouts, letterheads).",
        "Check whether the applicant's address on record needs updating via Form TM-16.",
        "If additional time is required, file Form TM-56 with the prescribed fee before expiry.",
        "Consider alternative submissions such as disclaimers or specification amendments where appropriate.",
      ],
    },
  ] satisfies ResourceChecklist[],
} as const;
