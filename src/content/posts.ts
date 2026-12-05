export const BLOG_CATEGORIES = [
  "Tax Notices and Appeals",
  "Individuals",
  "Business and Companies",
  "Trusts and Non-Profits",
  "Trademarks and IP",
  "Legal Updates",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export const BLOG_CATEGORY_LABELS_UR: Record<BlogCategory, string> = {
  "Tax Notices and Appeals": "ٹیکس نوٹسز اور اپیلز",
  Individuals: "افراد",
  "Business and Companies": "کاروبار اور کمپنیاں",
  "Trusts and Non-Profits": "ٹرسٹس اور غیر منافع بخش ادارے",
  "Trademarks and IP": "ٹریڈ مارکس اور دانشورانہ املاک",
  "Legal Updates": "قانونی اپڈیٹس",
};

export type PostBlock =
  | { type: "paragraph"; text: string }
  | { type: "italicNote"; text: string }
  | { type: "heading"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string; // < 60 chars
  metaDescription: string; // < 155 chars
  category: BlogCategory;
  lawCovered: string;
  publishedDate: string;
  publishedDateIso: string;
  lastReviewed: string;
  readingTime: string;
  excerpt: string;
  practiceAreaSlug: string;
  relatedPostSlug: string;
  blocks: PostBlock[];
  howWeCanHelp: string;
  placeholderNotice: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "fbr-notice-what-to-do-first-days",
    title: "You Received an FBR Notice: What to Do in the First Days",
    seoTitle: "FBR Notice: What to Do in the First Days | PZ Law Firm",
    metaDescription:
      "Got a notice from the FBR? Learn what to check, how to reply, and how appeals work, from the Commissioner (Appeals) to the High Court.",
    category: "Tax Notices and Appeals",
    lawCovered: "Income Tax Ordinance, 2001; Sales Tax Act, 1990",
    publishedDate: "15 September 2026",
    publishedDateIso: "2026-09-15",
    lastReviewed: "4 December 2026",
    readingTime: "4 min read",
    excerpt:
      "A notice from the Federal Board of Revenue (FBR) can be alarming, but it is also a process with rules and deadlines. If you handle the first few days well, you protect your right to explain your position and to appeal.",
    practiceAreaSlug: "income-tax-advisory-and-disputes",
    relatedPostSlug: "compliance-calendar-private-limited-company",
    placeholderNotice:
      "Informational summary reviewed against the Income Tax Ordinance, 2001 and Sales Tax Act, 1990 as in force on 4 December 2026. Confirm the appeal deadline printed on your own order.",
    blocks: [
      {
        type: "paragraph",
        text: "A notice from the Federal Board of Revenue (FBR) can be alarming, but it is also a process with rules and deadlines. If you handle the first few days well, you protect your right to explain your position and to appeal. If you ignore the notice, the department may decide the matter without hearing you.",
      },
      { type: "heading", text: "Step 1: Do not ignore it, and read it closely" },
      { type: "paragraph", text: "First, note what the notice actually says:" },
      {
        type: "ul",
        items: [
          "Who issued it, and under which section of the law (for example, a notice for amendment of an assessment, a notice for audit, or a show-cause notice).",
          "Which tax year or period it covers.",
          "What it asks for: documents, an explanation, or a hearing.",
          "The date and time it fixes for your reply or appearance.",
        ],
      },
      {
        type: "paragraph",
        text: "The section number matters, because it tells you what the officer can do and what your options will be.",
      },
      {
        type: "heading",
        text: "Step 2: Mark the deadline and check how the notice was served",
      },
      {
        type: "paragraph",
        text: "Write down the date by which you must reply. Also note the date on which you received the notice, and keep the envelope or the e-mail. Where service was irregular or late, that can become a ground of objection later.",
      },
      { type: "heading", text: "Step 3: Collect your records" },
      {
        type: "paragraph",
        text: "Gather your return for the year, bank statements, invoices, contracts, withholding certificates and any earlier correspondence with the department. Missing records are the most common reason a reply fails.",
      },
      { type: "heading", text: "Step 4: Reply in writing, and on time" },
      { type: "paragraph", text: "A good reply:" },
      {
        type: "ol",
        items: [
          "Refers to the notice by its number and date.",
          "Answers each point raised, in the order in which the notice raises it.",
          "Attaches documents as evidence and lists them.",
          "States any legal objection, such as an incorrect section, a time bar, or lack of jurisdiction.",
          "Asks for a hearing if one is needed.",
        ],
      },
      {
        type: "paragraph",
        text: "Keep a stamped or e-filed copy as proof that you replied.",
      },
      {
        type: "heading",
        text: "Step 5: If you need more time, ask before the deadline",
      },
      {
        type: "paragraph",
        text: "If you cannot collect your documents in time, request an extension in writing before the date expires. A request made after the deadline is far weaker.",
      },
      { type: "heading", text: "What if an order is passed against you?" },
      {
        type: "paragraph",
        text: "If the department passes an order after considering your reply, you may have a right of appeal. In general:",
      },
      {
        type: "ul",
        items: [
          "First appeal: to the Commissioner Inland Revenue (Appeals), generally within 30 days of the order. For income tax this appeal is under section 127 of the Income Tax Ordinance, 2001, and for sales tax under section 45B of the Sales Tax Act, 1990. The Commissioner (Appeals) may admit a late appeal if you show good cause.",
          "Second appeal: to the Appellate Tribunal Inland Revenue (ATIR). The time limit is generally 60 days from receipt of the order of the Commissioner (Appeals).",
          "Reference to the High Court: on questions of law only, under section 133 of the Income Tax Ordinance, generally within 90 days of the Tribunal's order.",
        ],
      },
      {
        type: "italicNote",
        text: "The appeal routes and time limits have been changed by recent Finance Acts. Reports indicate that the Finance Act, 2025 restored a two-tier system and that the Finance Act, 2026 added further changes, including faceless appeals. Check the current text of the law, or speak to a lawyer, before relying on any date.",
      },
      {
        type: "paragraph",
        text: "Also ask whether you can apply for a stay of recovery while your appeal is pending. A recovery notice or a bank attachment does not wait for your appeal to be decided, so act quickly.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          'Ignoring a notice because "the amount looks small".',
          "Replying orally or by phone and keeping no record.",
          "Missing the appeal date because the order arrived late or was sent to an old address.",
          "Paying or agreeing to a demand without checking whether the calculation is correct.",
        ],
      },
    ],
    howWeCanHelp:
      "We review the notice, prepare your reply, represent you at hearings and file appeals. If you have received a notice, please [contact us] with a copy, and we will tell you the first steps and the deadline.",
  },
  {
    slug: "sole-proprietorship-partnership-or-private-limited-company",
    title:
      "Sole Proprietorship, Partnership or Private Limited Company: Which Is Right for Your Business?",
    seoTitle: "Sole Proprietorship, Partnership or Company | PZ Law Firm",
    metaDescription:
      "Compare the main business structures in Pakistan: liability, tax, registration and when to move to a company.",
    category: "Business and Companies",
    lawCovered:
      "Companies Act, 2017; Partnership Act, 1932; Income Tax Ordinance, 2001",
    publishedDate: "2 October 2026",
    publishedDateIso: "2026-10-02",
    lastReviewed: "4 December 2026",
    readingTime: "5 min read",
    excerpt:
      "The structure you choose when you start a business affects who is responsible for its debts, how it is taxed, and how easily you can raise money or bring in partners.",
    practiceAreaSlug: "business-setup-and-structuring",
    relatedPostSlug: "compliance-calendar-private-limited-company",
    placeholderNotice:
      "Informational summary reviewed against the Companies Act, 2017, Partnership Act, 1932 and Income Tax Ordinance, 2001 as in force on 4 December 2026.",
    blocks: [
      {
        type: "paragraph",
        text: "The structure you choose when you start a business affects who is responsible for its debts, how it is taxed, and how easily you can raise money or bring in partners. You can change structure later, but doing so costs time and money, so it is worth thinking about early.",
      },
      { type: "heading", text: "The main options" },
      { type: "heading", text: "1. Sole proprietorship" },
      {
        type: "paragraph",
        text: "A business owned and run by one person. It is the simplest to start: you do not create a separate legal entity. The owner and the business are legally the same, so the owner is personally liable for all of its debts. Income is taxed in the owner's hands, under the rules for individuals. Registration with the FBR for an NTN, and for sales tax if needed, is still required.",
      },
      { type: "heading", text: "2. Partnership or Association of Persons (AOP)" },
      {
        type: "paragraph",
        text: "Two or more persons who share a business and its profits. The Partnership Act, 1932 governs this structure. A written partnership deed is essential: it should state each partner's share, powers, capital, how profits are divided, and what happens if a partner leaves. Partners are generally personally liable for the firm's debts. For tax purposes a firm or AOP may be assessed as a separate taxpayer, and its partners are taxed according to the rules for their share. A partnership should also consider registering the firm.",
      },
      { type: "heading", text: "3. Private limited company" },
      {
        type: "paragraph",
        text: "A company registered with the SECP under the Companies Act, 2017. It is a separate legal person, so its debts belong to the company, and the shareholders' risk is generally limited to the money they have put in. The law also allows a single-member company, so one person can own a company alone. A company must keep records, hold meetings, have its accounts prepared, and file returns with the SECP every year. These obligations are the main cost of the structure. A company is taxed as a separate taxpayer, and then its shareholders are taxed on what they receive.",
      },
      { type: "heading", text: "4. Limited liability partnership (LLP)" },
      {
        type: "paragraph",
        text: "A hybrid structure under the Limited Liability Partnership Act, 2017, which offers limited liability to partners with a more flexible internal structure than a company. It is often used by professional and small businesses. Check whether it suits your activity before choosing it.",
      },
      { type: "heading", text: "Quick comparison" },
      {
        type: "table",
        headers: [
          "Question",
          "Sole proprietorship",
          "Partnership / AOP",
          "Private limited company",
        ],
        rows: [
          ["Separate legal person?", "No", "Generally no", "Yes"],
          [
            "Personal liability of owners",
            "Unlimited",
            "Generally unlimited",
            "Generally limited to unpaid share capital",
          ],
          [
            "Setup effort",
            "Low",
            "Moderate (deed needed)",
            "Higher (SECP registration)",
          ],
          [
            "Ongoing compliance",
            "Low",
            "Moderate",
            "Higher (annual filings, audit rules)",
          ],
          ["Raising investment", "Difficult", "Moderate", "Easiest"],
          [
            "Continuity if the owner leaves",
            "Ends with the owner",
            "Depends on the deed",
            "Continues",
          ],
        ],
      },
      { type: "heading", text: "Questions to ask before you decide" },
      {
        type: "ol",
        items: [
          "How much risk are you taking? If a failure could create large debts or lawsuits, a company or LLP protects your personal assets better.",
          "Who are your partners, and how will you resolve disagreements? If more than one person is involved, put it in writing.",
          "Do you plan to raise money or add shareholders? Investors usually expect a company.",
          "Which tax treatment suits you? Compare the total tax cost of each structure for your expected profits. Rates and rules change every year, so ask for current figures.",
          "Can you manage the paperwork? A company needs regular filings. Missing them can bring penalties.",
        ],
      },
      { type: "heading", text: "A common path" },
      {
        type: "paragraph",
        text: "Many businesses start as a sole proprietorship or partnership, and form a company once they have staff, contracts, or investors, and the risk of personal liability becomes significant. If you expect to grow, it can be simpler to start with a company.",
      },
    ],
    howWeCanHelp:
      "We can compare the options for your situation, register your business, and draft the partnership deed or company documents. [Contact us] to send an enquiry.",
  },
  {
    slug: "compliance-calendar-private-limited-company",
    title: "A Compliance Calendar for Your Private Limited Company",
    seoTitle: "Private Limited Company Compliance Calendar | PZ Law Firm",
    metaDescription:
      "Key yearly filings and meetings for private companies in Pakistan: AGM, annual return, changes of officers and records.",
    category: "Business and Companies",
    lawCovered: "Companies Act, 2017; SECP rules",
    publishedDate: "20 October 2026",
    publishedDateIso: "2026-10-20",
    lastReviewed: "4 December 2026",
    readingTime: "4 min read",
    excerpt:
      "Incorporating a company is only the beginning. After registration, the Companies Act, 2017 expects a company to hold meetings, keep records and report to the SECP.",
    practiceAreaSlug: "company-incorporation-and-compliance",
    relatedPostSlug: "sole-proprietorship-partnership-or-private-limited-company",
    placeholderNotice:
      "Informational summary reviewed against the Companies Act, 2017 and current SECP eServices filing practice as of 4 December 2026.",
    blocks: [
      {
        type: "paragraph",
        text: "Incorporating a company is only the beginning. After registration, the Companies Act, 2017 expects a company to hold meetings, keep records and report to the SECP. Companies that fall behind can face penalties and, over time, problems when they need to open bank accounts, raise money or sell the business. This guide lists the main yearly obligations. The dates below are general, so check them against your own year-end and the latest SECP notices.",
      },
      { type: "heading", text: "1. Financial year-end" },
      {
        type: "paragraph",
        text: "Every company chooses a financial year. Many companies use 30 June, but you may use another year-end. Everything below counts from your year-end.",
      },
      { type: "heading", text: "2. Prepare the financial statements" },
      {
        type: "paragraph",
        text: "Within the period after year-end, the company must prepare its annual accounts: balance sheet, profit and loss account and notes. Some companies must have them audited by a practising chartered accountant. Whether yours needs an audit depends on its size and type, so confirm this at the start of each year, not after it ends.",
      },
      { type: "heading", text: "3. Hold the Annual General Meeting (AGM)" },
      {
        type: "paragraph",
        text: "A company's members meet to receive the accounts, appoint auditors where needed, and deal with other business. According to a recent SECP-related compliance guide, private companies must hold the AGM within 120 days* of the financial year-end. Give members proper notice and circulate the accounts before the meeting, and record the proceedings in written minutes. If you cannot meet the deadline, the law allows you to apply to the SECP for an extension, but you must apply before the date expires.",
      },
      { type: "heading", text: "4. File the annual return" },
      {
        type: "paragraph",
        text: "Section 130 of the Companies Act, 2017 requires every company to file an annual return. According to the SECP's own guidance, companies other than listed companies must file it within 30 days of holding the AGM. A company with a share capital files Form A, and a company without share capital files Form B. There is a relief for single-member companies and for private companies with paid-up capital of not more than three million rupees*: they need not file the full form where nothing has changed since the last return, but they must inform the registrar that there has been no change.",
      },
      { type: "heading", text: "5. Report changes as they happen" },
      {
        type: "paragraph",
        text: "Some changes must be reported soon after they occur, not at year-end. For example:",
      },
      {
        type: "ul",
        items: [
          "Appointment or change of directors, the chief executive, company secretary, chief financial officer, auditors and legal adviser (section 197, on Form 29).",
          "Change of the registered office, which according to compliance guides must be reported within 15 days*.",
          "Changes in share capital and the transfer of shares.",
        ],
      },
      { type: "heading", text: "6. Keep the statutory registers" },
      {
        type: "paragraph",
        text: "Keep up to date: the register of members, register of directors, minutes of board and general meetings, and the register of charges. Keep them at the registered office, ready for inspection.",
      },
      { type: "heading", text: "7. Do not forget tax compliance" },
      {
        type: "paragraph",
        text: "SECP filings are separate from the FBR. Companies must also file their income tax return, file monthly or annual withholding statements where applicable, and file sales tax returns if registered. The FBR deadlines are different from the SECP ones, and they change from year to year.",
      },
      {
        type: "heading",
        text: "A simple yearly calendar (example for a 30 June year-end)",
      },
      {
        type: "table",
        headers: ["When", "What"],
        rows: [
          ["By 30 June", "Year ends"],
          ["July to October", "Prepare accounts; arrange audit if required"],
          ["Within 120 days of year-end", "Hold the AGM"],
          ["Within 30 days after the AGM", "File the annual return with the SECP"],
          [
            "As they happen",
            "Report directors' changes, registered-office changes and share transfers",
          ],
          ["By the FBR's dates", "Income tax return, withholding and sales tax filings"],
        ],
      },
      {
        type: "italicNote",
        text: "Dates marked with an asterisk are taken from general guidance. Confirm them against the current Act and any SECP notification before relying on them.",
      },
      { type: "heading", text: "What happens if you miss a filing?" },
      {
        type: "paragraph",
        text: "The Act provides for penalties for default, and late filing can damage the company's standing with banks and counterparties. If you are already late, file as soon as you can and ask whether a regularisation scheme or reduced penalty is available.",
      },
    ],
    howWeCanHelp:
      "We prepare AGM papers and minutes, annual returns and forms, and manage your yearly compliance calendar. [Contact us] to set one up.",
  },
  {
    slug: "trademark-objection-notice-how-to-respond",
    title: "Trademark Objection Notice? How to Respond",
    seoTitle: "Trademark Objection Notice: How to Respond | PZ Law Firm",
    metaDescription:
      "The Trade Marks Registry has raised an objection to your application. Learn what it means, the time limit for a reply, and how to answer it.",
    category: "Trademarks and IP",
    lawCovered: "Trade Marks Ordinance, 2001; Trade Marks Rules, 2004",
    publishedDate: "12 November 2026",
    publishedDateIso: "2026-11-12",
    lastReviewed: "4 December 2026",
    readingTime: "5 min read",
    excerpt:
      "After you file a trademark application, the Trade Marks Registry examines it. A notice to remove objections under section 27 is not a refusal—it is an invitation to answer.",
    practiceAreaSlug: "trademarks-and-intellectual-property",
    relatedPostSlug: "sole-proprietorship-partnership-or-private-limited-company",
    placeholderNotice:
      "Informational summary reviewed against the Trade Marks Ordinance, 2001 and Trade Marks Rules as in force on 4 December 2026.",
    blocks: [
      {
        type: "paragraph",
        text: "After you file a trademark application, the Trade Marks Registry examines it. If the examiner finds a problem, the Registry sends a notice to remove objections under section 27 of the Trade Marks Ordinance, 2001. This is not a refusal. It is an invitation to answer the objection, and a good reply often leads to acceptance of the application.",
      },
      { type: "heading", text: "What the notice usually says" },
      {
        type: "paragraph",
        text: "The notice identifies your application number and class, the ground of objection, and the time you have to respond. Common grounds include:",
      },
      {
        type: "ul",
        items: [
          "Lack of distinctiveness. The mark is said to be devoid of distinctive character, for example because it consists of ordinary letters, a common word or a simple shape (section 14).",
          "Descriptiveness. The mark describes the kind, quality or purpose of the goods or services.",
          "Conflict with an earlier mark. The mark is identical or similar to a mark already on the register for related goods or services.",
          "Defects in the application, such as an unclear specification or a missing document.",
        ],
      },
      { type: "heading", text: "The time limit" },
      {
        type: "paragraph",
        text: "Read the notice for the date it was issued. The notice normally requires a written reply within two months of the date of issue under Rule 27(2) of the Trade Marks Rules, 2004, and it warns that if no reply is received, the application may be treated as abandoned. The applicant can ask for more time on Form TM-56, paying the fee for each request. The extension is allowed under Rule 80(1)(b), and the total time, including extensions, cannot go beyond three months* from the notice.",
      },
      {
        type: "paragraph",
        text: "This is the most important point. Mark the date, and start work as soon as you receive the notice, because a missed deadline can end the application and you would have to file again.",
      },
      { type: "heading", text: "How to build a strong reply" },
      {
        type: "ol",
        items: [
          "Answer each ground separately. Quote the objection and respond to it directly.",
          "Look at the mark as a whole. Registrars examine the overall impression. A logo with a device, a particular design or a distinctive arrangement is not objectionable just because part of it uses ordinary letters or words.",
          "Explain why the mark is distinctive. Say what makes it recognisable, and why it does not describe your goods or services.",
          "Show use, if you have it. The Ordinance allows a mark to be registered, despite an objection of lack of distinctiveness, if it has in fact acquired a distinctive character through use before the application date. Attach dated evidence: invoices, advertising, packaging, website pages, letterheads.",
          "Offer sensible concessions. The Ordinance allows the Registrar to require a disclaimer of parts of a mark that are not distinctive (section 21), and you can restrict the list of goods or services (section 31). Offering these in the alternative often resolves an objection without losing the mark.",
          "Keep the application details correct. If your address has changed, update it by Form TM-16, so that later notices reach you.",
          "Sign and file the reply properly. If you act through an agent, include the authority form. File the reply with proof of delivery, and keep the receipt.",
        ],
      },
      { type: "heading", text: "If the Registrar is not satisfied" },
      {
        type: "paragraph",
        text: "If the Registrar still has concerns after your reply, the Registrar may require amendments or may refuse the application. A refusal should state the grounds in writing, and you may then have further remedies such as a hearing or an appeal. Ask a lawyer about the time limits for these.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "Waiting until the last week to start.",
          "Replying with a general letter that does not answer the specific ground.",
          "Sending no evidence of use.",
          "Failing to update an address, so that the next notice is missed.",
        ],
      },
    ],
    howWeCanHelp:
      "We prepare replies to objection notices, file extension requests and update your records. If you have received a notice, [contact us] and send a copy, so that we can tell you the deadline and the best response.",
  },
  {
    slug: "setting-up-a-trust-in-islamabad-2020-act",
    title: "Setting Up a Trust in Islamabad Under the 2020 Act",
    seoTitle: "Setting Up a Trust in Islamabad (2020 Act) | PZ Law Firm",
    metaDescription:
      "How to create and register a trust in the Islamabad Capital Territory: who can be a trustee, who can benefit, and the duties that follow.",
    category: "Trusts and Non-Profits",
    lawCovered: "Islamabad Capital Territory Trust Act, 2020 (Act XXV of 2020)",
    publishedDate: "28 November 2026",
    publishedDateIso: "2026-11-28",
    lastReviewed: "4 December 2026",
    readingTime: "5 min read",
    excerpt:
      "In the Islamabad Capital Territory, trusts are governed by the Islamabad Capital Territory Trust Act, 2020. Learn what is required to create and register a trust and the ongoing duties of trustees.",
    practiceAreaSlug: "trusts-non-profits-and-charities",
    relatedPostSlug: "fbr-notice-what-to-do-first-days",
    placeholderNotice:
      "Informational summary reviewed against the Islamabad Capital Territory Trust Act, 2020 as in force on 4 December 2026.",
    blocks: [
      {
        type: "paragraph",
        text: "A trust lets one person (the author of the trust) place property in the hands of another (the trustee) to be managed for the benefit of others (the beneficiaries). Trusts are used for family arrangements, for businesses and for charitable work such as schools, clinics and orphanages. In the Islamabad Capital Territory, trusts are now governed by the Islamabad Capital Territory Trust Act, 2020.",
      },
      { type: "heading", text: "What is needed to create a trust" },
      {
        type: "paragraph",
        text: "The Act requires that the trust show these things:",
      },
      {
        type: "ul",
        items: [
          "A clear intention by the author to create a trust.",
          "A lawful purpose.",
          "Identifiable beneficiaries. The Act says that a beneficiary must be a natural person, and a company or other legal person cannot be one. A trust for orphans therefore has individual orphans as its beneficiaries, even if it runs an orphanage as the means of helping them.",
          "Property, which must actually be transferred to the trustee. Movable property needs a written declaration or a transfer of ownership, and immovable property needs a registered instrument.",
        ],
      },
      {
        type: "paragraph",
        text: "The author may name himself or herself as the trustee. The Act expressly allows this, unless the trust is declared by will. It also allows a trust to have a sole trustee.",
      },
      { type: "heading", text: "Who can be a trustee" },
      {
        type: "paragraph",
        text: "As the Act was published in 2020, only a natural person may be a trustee. A person must be capable of holding property and competent to contract. A company cannot act as trustee under the Act in its original form, although later amendments have been proposed. Check the current text if you want a corporate trustee.",
      },
      { type: "heading", text: "Registration" },
      {
        type: "paragraph",
        text: "A trust cannot begin to function until it is registered. The application goes to the Directorate of Labour and Industries, Islamabad Capital Territory. It must include information about:",
      },
      {
        type: "ul",
        items: [
          "the purpose of the trust,",
          "the author and each trustee,",
          "the beneficiaries, and",
          "anyone who ultimately controls the trust.",
        ],
      },
      {
        type: "paragraph",
        text: "Each trustee must also file an affidavit confirming that he or she understands a trustee's duties. After the application is made, law-enforcement agencies verify the information. Property held by the trust must be registered in the name of the trust.",
      },
      { type: "heading", text: "The duties of a trustee" },
      {
        type: "paragraph",
        text: "The Act gives trustees real responsibilities. Among them:",
      },
      {
        type: "ul",
        items: [
          "Keep proper accounts, and have them audited by an independent auditor at least once a year. File financial reports with the Director every year.",
          "Keep records of the trust, and its beneficiaries, for at least five years.",
          "Act impartially among the beneficiaries, and in their interest.",
          "Avoid conflicts of interest. A trustee must not profit from the trust, or buy trust property, without lawful authority.",
          "Take no pay, unless the trust deed expressly allows it. A trustee is entitled to be reimbursed for proper expenses.",
          "Give information to the beneficiaries and to the authorities when required.",
        ],
      },
      {
        type: "paragraph",
        text: "Failure to comply can lead to penalties, including fines, and in some cases imprisonment. These apply to trustees personally, so this is not a role to take lightly.",
      },
      { type: "heading", text: "Planning for the future" },
      { type: "paragraph", text: "A good deed anticipates problems:" },
      {
        type: "ul",
        items: [
          "Name successors. The Act has rules for appointing new trustees, but if the deed names a nominee, the process is simpler. A trust with a sole trustee, in particular, should name who takes over if that trustee dies or becomes unable to act.",
          "Decide on revocation. The Act limits the author's ability to revoke a trust unless the right is reserved. For a charity, the better choice is usually an irrevocable trust, with a direction that the property goes to a similar charity if the trust ends.",
          "Consider a protector or adviser, who can approve major decisions and replace a trustee if needed.",
        ],
      },
      { type: "heading", text: "One important caution for charities" },
      {
        type: "paragraph",
        text: "The Act says it does not affect the rules on religious or charitable endowments and on waqf. Depending on how your trust is structured and what it does, it may fall under another registration regime, such as one for waqf properties or for non-profit organisations, in addition to or instead of this Act. Decide this at the start, with proper advice, because it determines where you register and which rules apply. A trust that collects donations from the public may also need further approval, and approval from the tax authority if you want tax exemption.",
      },
    ],
    howWeCanHelp:
      "We draft trust deeds, advise on the correct registration route, prepare the application and affidavits, and set up your accounts and audit calendar. [Contact us] to discuss your plans.",
  },
];

export const EDITORIAL_CALENDAR = [
  {
    month: "Month 1",
    postA: "You received an FBR notice: what to do first (published placeholder)",
    postB: "Sole proprietorship, partnership or private limited company (published placeholder)",
  },
  {
    month: "Month 2",
    postA: "Annual compliance calendar for a private company (published placeholder)",
    postB: "Do you need an NTN, and who must file a return?",
  },
  {
    month: "Month 3",
    postA: "How to respond to a trademark objection (published placeholder)",
    postB: "How to register a trademark in Pakistan, step by step",
  },
  {
    month: "Month 4",
    postA: "Setting up a trust in Islamabad under the 2020 Act (published placeholder)",
    postB: "Trustee duties and annual audit requirements",
  },
  {
    month: "Month 5",
    postA: "How to appeal a tax order: from Commissioner (Appeals) to the High Court",
    postB: "Sales tax registration and common compliance mistakes",
  },
  {
    month: "Month 6",
    postA: "Directors' duties and liabilities under the Companies Act, 2017",
    postB: "Shareholder agreements: clauses startups often forget",
  },
] as const;

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
