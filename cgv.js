// ==========================================================
// EL DJOUAL DISTRIBUTION — CGU / CGV Page
// Handles full FR / EN / AR translations (18 articles + TOC),
// sticky navbar, RTL layout, and PDF printing.
// ==========================================================
(() => {
  const TRANSLATIONS = {
    fr: {
      meta: {
        title: "Conditions Générales d’Utilisation et de Vente — EL DJOUAL DISTRIBUTION",
        description: "Conditions Générales d’Utilisation et de Vente (CGU/CGV) B2B d’EL DJOUAL DISTRIBUTION — Distribution de téléphones mobiles et produits Samsung en Algérie."
      },
      nav: {
        aria: "Navigation principale",
        langAria: "Choisir la langue",
        home: "Accueil",
        catalogue: "Catalogue",
        accessories: "Accessoires",
        partners: "Partenaires",
        about: "À propos de nous",
        becomePartner: "Devenir partenaire",
        contact: "Contact",
        email: "E-mail",
        whatsapp: "WhatsApp",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu"
      },
      hero: {
        back: "Retour au site",
        eyebrow: "RELATIONS COMMERCIALES ENTRE PROFESSIONNELS (B2B)",
        title: "Conditions Générales d’Utilisation et de Vente.",
        subtitle: "Distribution de téléphones mobiles et de produits Samsung en Algérie — EL DJOUAL DISTRIBUTION.",
        updatedLabel: "Dernière mise à jour :",
        updatedDate: "26 novembre 2026",
        refNote: "",
        printBtn: "Imprimer / Enregistrer en PDF"
      },
      toc: {
        title: "SOMMAIRE"
      }
    },
    en: {
      meta: {
        title: "Terms of Use & B2B Terms of Sale (CGU/CGV) — EL DJOUAL DISTRIBUTION",
        description: "B2B Terms of Use and Sale for EL DJOUAL DISTRIBUTION — Samsung mobile phone distributor in Algeria."
      },
      nav: {
        aria: "Main navigation",
        langAria: "Choose language",
        home: "Home",
        catalogue: "Catalogue",
        accessories: "Accessories",
        partners: "Partners",
        about: "About us",
        becomePartner: "Become a partner",
        contact: "Contact",
        email: "Email",
        whatsapp: "WhatsApp",
        openMenu: "Open menu",
        closeMenu: "Close menu"
      },
      hero: {
        back: "Back to site",
        eyebrow: "BUSINESS-TO-BUSINESS COMMERCIAL TERMS (B2B)",
        title: "Terms of Use & Terms of Sale.",
        subtitle: "Distribution of Samsung mobile phones and products in Algeria — EL DJOUAL DISTRIBUTION.",
        updatedLabel: "Last updated:",
        updatedDate: "November 26, 2026",
        refNote: "English translation provided for informational purposes only. In the event of any discrepancy or dispute, the original French version shall prevail.",
        printBtn: "Print / Save as PDF"
      },
      toc: {
        title: "CONTENTS"
      }
    },
    ar: {
      meta: {
        title: "الشروط العامة للاستخدام والبيع (CGU/CGV) — EL DJOUAL DISTRIBUTION",
        description: "الشروط العامة للاستخدام والبيع للمحترفين (B2B) لشركة EL DJOUAL DISTRIBUTION — موزع سامسونج في الجزائر."
      },
      nav: {
        aria: "القائمة الرئيسية",
        langAria: "اختر اللغة",
        home: "الرئيسية",
        catalogue: "الكتالوج",
        accessories: "الإكسسوارات",
        partners: "شركاؤنا",
        about: "من نحن",
        becomePartner: "كن شريكاً لنا",
        contact: "اتصل بنا",
        email: "البريد",
        whatsapp: "واتساب",
        openMenu: "فتح القائمة",
        closeMenu: "إغلاق القائمة"
      },
      hero: {
        back: "العودة إلى الموقع",
        eyebrow: "العلاقات التجارية بين المحترفين (B2B)",
        title: "الشروط العامة للاستخدام والبيع.",
        subtitle: "توزيع الهواتف المحمولة ومنتجات سامسونج في الجزائر — EL DJOUAL DISTRIBUTION.",
        updatedLabel: "آخر تحديث:",
        updatedDate: "26 نوفمبر 2026",
        refNote: "تُقدَّم هذه الترجمة العربية لأغراض إعلامية فقط. وفي حال وجود أي اختلاف أو نزاع، يُعتدّ بالنص الفرنسي الأصلي كمرجع رسمي.",
        printBtn: "طباعة / حفظ بصيغة PDF"
      },
      toc: {
        title: "الفهرس"
      }
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const getByPath = (obj, path) => path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

  const CGV_TOC_FR = $("#cgvTocNav") ? $("#cgvTocNav").innerHTML : "";
  const CGV_DOC_FR = $("#cgvDocument") ? $("#cgvDocument").innerHTML : "";

  const CGV_TOCS = {
    fr: CGV_TOC_FR,
    en: `
      <a href="#article-1"><span>01</span> Company identification</a>
      <a href="#article-2"><span>02</span> Purpose and scope</a>
      <a href="#article-3"><span>03</span> Use of the website</a>
      <a href="#article-4"><span>04</span> Product presentation</a>
      <a href="#article-5"><span>05</span> Prices and commercial offers</a>
      <a href="#article-6"><span>06</span> Inquiries and orders</a>
      <a href="#article-7"><span>07</span> Payment terms</a>
      <a href="#article-8"><span>08</span> Delivery and receipt</a>
      <a href="#article-9"><span>09</span> 12-month commercial warranty</a>
      <a href="#article-10"><span>10</span> Returns and claims</a>
      <a href="#article-11"><span>11</span> Liability</a>
      <a href="#article-12"><span>12</span> Personal data protection</a>
      <a href="#article-13"><span>13</span> Intellectual property</a>
      <a href="#article-14"><span>14</span> External links and services</a>
      <a href="#article-15"><span>15</span> Force majeure</a>
      <a href="#article-16"><span>16</span> Amendment of terms</a>
      <a href="#article-17"><span>17</span> Governing law and disputes</a>
      <a href="#article-18"><span>18</span> Acceptance of terms</a>
    `,
    ar: `
      <a href="#article-1"><span>01</span> التعريف بالشركة</a>
      <a href="#article-2"><span>02</span> الموضوع ونطاق التطبيق</a>
      <a href="#article-3"><span>03</span> استخدام الموقع الإلكتروني</a>
      <a href="#article-4"><span>04</span> عرض المنتجات</a>
      <a href="#article-5"><span>05</span> الأسعار والعروض التجارية</a>
      <a href="#article-6"><span>06</span> الاستفسارات والطلبات</a>
      <a href="#article-7"><span>07</span> شروط الدفع</a>
      <a href="#article-8"><span>08</span> التوصيل واستلام المنتجات</a>
      <a href="#article-9"><span>09</span> الضمان التجاري لمدة 12 شهراً</a>
      <a href="#article-10"><span>10</span> الإرجاع والشكاوى</a>
      <a href="#article-11"><span>11</span> المسؤولية</a>
      <a href="#article-12"><span>12</span> حماية المعطيات الشخصية</a>
      <a href="#article-13"><span>13</span> الملكية الفكرية</a>
      <a href="#article-14"><span>14</span> الروابط والخدمات الخارجية</a>
      <a href="#article-15"><span>15</span> القوة القاهرة</a>
      <a href="#article-16"><span>16</span> تعديل الشروط العامة</a>
      <a href="#article-17"><span>17</span> القانون المطبق وتسوية النزاعات</a>
      <a href="#article-18"><span>18</span> قبول الشروط العامة</a>
    `
  };

  const CGV_DOCS = {
    fr: CGV_DOC_FR,
    en: `
      <div class="cgv-doc-header">
        <p class="cgv-doc-brand">EL DJOUAL DISTRIBUTION</p>
        <h2>GENERAL TERMS OF USE AND SALE</h2>
        <p class="cgv-doc-sub">Business-to-Business commercial relations (B2B) · Distribution of mobile phones and Samsung products in Algeria</p>
        <ul class="legal-list">
          <li><strong>Last updated:</strong> November 26, 2026</li>
          <li><strong>Registered office:</strong> 03 rue Mohamed Madour, Belle Vue, El Harrach, Algiers, Algeria</li>
          <li><strong>Email:</strong> <a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a></li>
          <li><strong>Phone:</strong> <a class="ltr-num" href="tel:+213563516895">+213 563 516 895</a></li>
        </ul>
        <p class="legal-intro">These terms define the conditions for using the EL DJOUAL DISTRIBUTION catalog website and govern commercial relations with its business clients. They must be read together with the quotations, proforma invoices, invoices, purchase orders, and warranty documents applicable to each transaction.</p>
      </div>

      <section id="article-1" class="legal-article">
        <h3><span>ARTICLE 1</span> COMPANY IDENTIFICATION</h3>
        <p>This website is published by EL DJOUAL DISTRIBUTION, specializing in the distribution of mobile phones and Samsung-branded products in Algeria.</p>
        <p>The company offers its products primarily to professionals, including resellers, retailers, distributors, enterprises, and other economic operators.</p>
        <p>Company information:</p>
        <ul class="legal-list">
          <li><strong>Company name:</strong> EL DJOUAL DISTRIBUTION</li>
          <li><strong>Activity:</strong> Distribution of mobile phones and Samsung products</li>
          <li><strong>Registered office address:</strong> 03 rue Mohamed Madour, Belle Vue, El Harrach, Algiers, Algeria</li>
          <li><strong>Email address:</strong> <a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a></li>
          <li><strong>Phone:</strong> <a class="ltr-num" href="tel:+213563516895">+213 563 516 895</a></li>
        </ul>
      </section>

      <section id="article-2" class="legal-article">
        <h3><span>ARTICLE 2</span> PURPOSE AND SCOPE OF APPLICATION</h3>
        <p>These General Terms of Use and Sale define the conditions for accessing and using the EL DJOUAL DISTRIBUTION website as well as the general terms governing commercial relations between the company and its professional clients.</p>
        <p>The website is intended to showcase the products marketed by EL DJOUAL DISTRIBUTION, enable professionals to browse the catalog, and allow them to contact the sales teams to obtain information, stock availability, and price quotations.</p>
        <p>Any commercial request, order, or transaction carried out with EL DJOUAL DISTRIBUTION implies acceptance of the specific terms agreed between the parties.</p>
      </section>

      <section id="article-3" class="legal-article">
        <h3><span>ARTICLE 3</span> USE OF THE WEBSITE</h3>
        <p>Access to the website is open to any person wishing to view information relating to the company’s products and activities.</p>
        <p>The user undertakes to:</p>
        <ul class="legal-bullets">
          <li>Provide accurate information when using contact forms.</li>
          <li>Not use the website for fraudulent or unlawful purposes.</li>
          <li>Not impair the operation or security of the website.</li>
          <li>Not reproduce or exploit website content without prior authorization.</li>
        </ul>
        <p>EL DJOUAL DISTRIBUTION reserves the right to modify, suspend, or temporarily interrupt certain website features for technical, maintenance, or security reasons.</p>
      </section>

      <section id="article-4" class="legal-article">
        <h3><span>ARTICLE 4</span> PRODUCT PRESENTATION</h3>
        <p>The products displayed on the website are primarily mobile phones and other Samsung products offered for distribution.</p>
        <p>EL DJOUAL DISTRIBUTION strives to provide accurate and up-to-date information regarding product references, technical specifications, available models and versions, visuals, descriptions, and commercial availability.</p>
        <p>Photographs, illustrations, and descriptions are provided for informational purposes only and may differ slightly from the actual products supplied.</p>
        <p>The listing of a product in the catalog does not constitute a guarantee of immediate or permanent availability.</p>
        <p>The company reserves the right to modify its catalog, references, and assortment according to supply conditions and the evolution of its commercial offering.</p>
      </section>

      <section id="article-5" class="legal-article">
        <h3><span>ARTICLE 5</span> PRICES AND COMMERCIAL OFFERS</h3>
        <p>Product prices are communicated to business clients via quotation, commercial offer, proforma invoice, or any other appropriate commercial document.</p>
        <p>Pricing may vary depending on quantities ordered, selected references and models, stock availability, supply conditions, and the commercial terms agreed with the client.</p>
        <p>Unless otherwise specified, communicated prices are stated in Algerian Dinars (DZD).</p>
        <p>The applicable prices, discounts, and special terms are those confirmed in the commercial offer or contractual document accepted by the parties.</p>
        <p>Every commercial offer specifies, where applicable, its validity period, any applicable taxes, and payment terms.</p>
      </section>

      <section id="article-6" class="legal-article">
        <h3><span>ARTICLE 6</span> INQUIRIES AND ORDERS</h3>
        <p>Business clients may submit their inquiries by telephone, email, contact form, or directly to the sales department.</p>
        <p>Inquiries may cover product availability, professional pricing, available quantities, delivery conditions, payment methods, and tailored commercial offers.</p>
        <p>An inquiry or price request does not constitute a binding order.</p>
        <p>Every order requires written confirmation from EL DJOUAL DISTRIBUTION, notably through an accepted quotation, a validated proforma invoice, or any other commercial document agreed between the parties.</p>
        <p>The company reserves the right to request additional information about the client prior to validating an order.</p>
      </section>

      <section id="article-7" class="legal-article">
        <h3><span>ARTICLE 7</span> PAYMENT TERMS</h3>
        <p>Payment terms are defined by mutual agreement between EL DJOUAL DISTRIBUTION and the business client.</p>
        <p>Depending on the agreed commercial terms, payments may be made by bank transfer, bank deposit, check, cash within the limits and conditions set by applicable regulations, or any other legally authorized payment method accepted by both parties.</p>
        <p>Payment terms, due dates, and any advance deposits are specified in the corresponding quotation, proforma invoice, or invoice.</p>
        <p>Unless otherwise agreed in writing, payment must be made in accordance with the due dates agreed between the parties.</p>
        <p>Any late payment may result, under the conditions provided by applicable regulations and contractual commitments, in the suspension of new orders or ongoing deliveries.</p>
      </section>

      <section id="article-8" class="legal-article">
        <h3><span>ARTICLE 8</span> DELIVERY AND RECEIPT OF PRODUCTS</h3>
        <p>Delivery terms are defined upon order confirmation. They specify in particular the delivery location, estimated lead times, transport arrangements, any delivery fees, and the respective responsibilities of the parties.</p>
        <p>Communicated delivery times are provided for guidance only, unless expressly agreed otherwise in writing.</p>
        <p>EL DJOUAL DISTRIBUTION undertakes to inform the client of any significant issue likely to affect delivery.</p>
        <p>Upon receipt of the goods, the business client is invited to inspect their quantity, product reference, and apparent condition.</p>
        <p>Any anomaly observed must be reported to the company as soon as possible, accompanied by the necessary supporting evidence, without prejudice to rights provided under applicable legislation.</p>
      </section>

      <section id="article-9" class="legal-article">
        <h3><span>ARTICLE 9</span> 12-MONTH COMMERCIAL WARRANTY</h3>
        <p>Products marketed by EL DJOUAL DISTRIBUTION benefit from a twelve (12) month commercial warranty, in accordance with the terms applicable to each product and the warranty documents provided to the client.</p>
        <p>The warranty takes effect from the date of purchase or invoicing, as specified on the warranty document.</p>
        <p>Processing a warranty claim may require presentation of the purchase invoice, the warranty certificate where applicable, identification of the product and its serial number or IMEI, as well as compliance with the manufacturer’s usage and maintenance instructions.</p>
        <p>The warranty covers operating or manufacturing defects recognized as falling within warranty coverage, in accordance with applicable terms.</p>
        <p>The following may notably be excluded from warranty coverage, within the limits permitted by law: damage resulting from misuse, impacts, drops and physical damage, liquid damage or improper exposure to moisture, interventions or repairs carried out by unauthorized persons, and deterioration resulting from failure to follow manufacturer recommendations.</p>
        <p>Each warranty claim is assessed according to the nature of the defect and the applicable warranty conditions.</p>
        <p>This commercial warranty neither limits nor replaces any statutory warranties that may apply.</p>
      </section>

      <section id="article-10" class="legal-article">
        <h3><span>ARTICLE 10</span> RETURNS AND CLAIMS</h3>
        <p>Any return request or claim must be submitted in writing to EL DJOUAL DISTRIBUTION’s sales department, specifying the product reference, invoice or delivery note number, nature of the issue encountered, and relevant supporting documents or photographs where applicable.</p>
        <p>No commercial return may be made without the prior agreement of the company and instructions regarding return procedures.</p>
        <p>Requests will be reviewed according to the nature of the issue, the agreed terms of sale, and applicable warranties.</p>
        <p>Returned products must be accompanied by the accessories and documents required for their identification and processing.</p>
        <p>Returns related to an ordering error, change of mind, or specific commercial request are subject to the company’s prior written approval.</p>
      </section>

      <section id="article-11" class="legal-article">
        <h3><span>ARTICLE 11</span> LIABILITY</h3>
        <p>EL DJOUAL DISTRIBUTION uses reasonable efforts to ensure the accuracy of information published on its website and the proper operation of its services.</p>
        <p>However, the company does not guarantee the complete absence of errors, interruptions, or technical issues.</p>
        <p>The company shall not be held liable for damages resulting from fraudulent use of the website, improper use of published information, or any external event beyond its control.</p>
        <p>This limitation does not apply to liabilities that cannot be excluded or limited under Algerian law.</p>
      </section>

      <section id="article-12" class="legal-article">
        <h3><span>ARTICLE 12</span> PERSONAL DATA PROTECTION</h3>
        <p>In the course of its commercial activities, EL DJOUAL DISTRIBUTION may collect certain information regarding users and its business clients.</p>
        <p>Collected data may notably include the full name of the representative or business contact, company name, telephone numbers, email address, business address, and information required to process commercial inquiries and orders.</p>
        <p>This information is used to respond to inquiries, prepare commercial offers and quotations, follow up on orders, manage the commercial relationship, and meet administrative, accounting, and legal obligations.</p>
        <p>EL DJOUAL DISTRIBUTION undertakes to implement the necessary measures to protect personal data against unauthorized access, use, or disclosure.</p>
        <p>Data are disclosed only to authorized persons or bodies, strictly to the extent necessary for processing purposes and in compliance with applicable regulations.</p>
        <p>Data subjects have the rights provided under Algerian personal data protection law, notably the rights to information, access, rectification and, where legal conditions are met, objection or erasure.</p>
        <p>Any request relating to personal data may be sent to: <a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a>.</p>
        <p>Data processing is carried out in compliance with Law No. 18-07 of June 10, 2018, as amended and supplemented.</p>
      </section>

      <section id="article-13" class="legal-article">
        <h3><span>ARTICLE 13</span> INTELLECTUAL PROPERTY</h3>
        <p>All elements appearing on the website, including texts, photographs, logos, illustrations, graphics, presentations, and content, are protected under applicable intellectual property laws.</p>
        <p>Any reproduction, representation, distribution, modification, or exploitation, in whole or in part, without the prior authorization of the relevant rights holders is prohibited.</p>
        <p>Trademarks, logos, and trade names belonging to third parties remain the property of their respective owners.</p>
        <p>Mention of the Samsung brand and presentation of its products serve solely to identify the products marketed. They do not necessarily imply that the website or the company is affiliated with Samsung Electronics or officially represents that brand.</p>
      </section>

      <section id="article-14" class="legal-article">
        <h3><span>ARTICLE 14</span> EXTERNAL LINKS AND SERVICES</h3>
        <p>The website may contain links to third-party platforms or websites.</p>
        <p>EL DJOUAL DISTRIBUTION does not control the content, privacy policies, or practices of these external platforms.</p>
        <p>Access to such services is at the user’s own risk and subject to the terms of each respective platform.</p>
      </section>

      <section id="article-15" class="legal-article">
        <h3><span>ARTICLE 15</span> FORCE MAJEURE</h3>
        <p>Neither party shall be held liable for any delay or failure to perform its obligations resulting from a force majeure event recognized under Algerian law.</p>
        <p>Such events may notably include natural disasters, fires, floods, conflicts, administrative decisions, major transport disruptions, or unforeseeable events beyond the control of the parties.</p>
        <p>The affected party shall notify the other party as soon as possible and take reasonable steps to mitigate the consequences of the event.</p>
      </section>

      <section id="article-16" class="legal-article">
        <h3><span>ARTICLE 16</span> AMENDMENT OF GENERAL TERMS</h3>
        <p>EL DJOUAL DISTRIBUTION reserves the right to amend these General Terms at any time, notably to reflect legislative, regulatory, commercial, or technical developments.</p>
        <p>The applicable version is the one published on the website on the date of consultation or the version expressly accepted within the framework of a contractual relationship.</p>
        <p>Amendments to these General Terms do not affect contractual commitments already concluded, unless agreed otherwise by the parties or required by law.</p>
      </section>

      <section id="article-17" class="legal-article">
        <h3><span>ARTICLE 17</span> GOVERNING LAW AND DISPUTE RESOLUTION</h3>
        <p>These General Terms are governed by Algerian law.</p>
        <p>In the event of a dispute relating to their interpretation, performance, or a commercial relationship, the parties undertake to seek an amicable settlement first.</p>
        <p>Failing an amicable resolution, the dispute shall be submitted to the Algerian courts having material and territorial jurisdiction, in accordance with applicable rules of jurisdiction.</p>
      </section>

      <section id="article-18" class="legal-article">
        <h3><span>ARTICLE 18</span> ACCEPTANCE OF GENERAL TERMS</h3>
        <p>Browsing and using the website implies acknowledgement of these General Terms of Use.</p>
        <p>Any commercial relationship and any order concluded with EL DJOUAL DISTRIBUTION are also subject to the specific commercial terms accepted by the parties.</p>
        <p>For any question regarding these General Terms, users and business clients may contact the company using the contact details provided below.</p>
      </section>

      <div class="legal-contact-card cgv-signature-card">
        <strong>EL DJOUAL DISTRIBUTION</strong>
        <span>03 rue Mohamed Madour, Belle Vue, El Harrach, Algiers, Algeria</span>
        <span><a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a> &nbsp;|&nbsp; <a class="ltr-num" href="tel:+213563516895">+213 563 516 895</a></span>
        <span>Distribution of mobile phones and Samsung products in Algeria.</span>
      </div>
    `,
    ar: `
      <div class="cgv-doc-header">
        <p class="cgv-doc-brand">EL DJOUAL DISTRIBUTION</p>
        <h2>الشروط العامة للاستخدام والبيع</h2>
        <p class="cgv-doc-sub">العلاقات التجارية بين المحترفين (B2B) · توزيع الهواتف المحمولة ومنتجات سامسونج في الجزائر</p>
        <ul class="legal-list">
          <li><strong>آخر تحديث:</strong> 26 نوفمبر 2026</li>
          <li><strong>المقر الاجتماعي:</strong> 03 شارع محمد مدور، بيل فيو، الحراش، الجزائر العاصمة، الجزائر</li>
          <li><strong>البريد الإلكتروني:</strong> <a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a></li>
          <li><strong>الهاتف:</strong> <a class="ltr-num" href="tel:+213563516895">+213 563 516 895</a></li>
        </ul>
        <p class="legal-intro">تحدّد هذه الشروط كيفيات استخدام موقع الكتالوج الخاص بشركة EL DJOUAL DISTRIBUTION وتؤطّر العلاقات التجارية مع عملائها المحترفين. ويجب قراءتها إلى جانب عروض الأسعار والفواتير الأولية (البروفورما) والفواتير وسندات الطلب ووثائق الضمان المطبّقة على كل معاملة.</p>
      </div>

      <section id="article-1" class="legal-article">
        <h3><span>المادة 1</span> التعريف بالشركة</h3>
        <p>يُشرف على نشر هذا الموقع الإلكتروني شركة EL DJOUAL DISTRIBUTION، المتخصصة في توزيع الهواتف المحمولة ومنتجات علامة سامسونج في الجزائر.</p>
        <p>توجّه الشركة منتجاتها أساساً إلى المحترفين، ولا سيما بائعي التجزئة والتجار والموزعين والشركات والمتعاملين الاقتصاديين الآخرين.</p>
        <p>معلومات حول الشركة:</p>
        <ul class="legal-list">
          <li><strong>التسمية الاجتماعية:</strong> EL DJOUAL DISTRIBUTION</li>
          <li><strong>النشاط:</strong> توزيع الهواتف المحمولة ومنتجات سامسونج</li>
          <li><strong>عنوان المقر الاجتماعي:</strong> 03 شارع محمد مدور، بيل فيو، الحراش، الجزائر العاصمة، الجزائر</li>
          <li><strong>البريد الإلكتروني:</strong> <a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a></li>
          <li><strong>الهاتف:</strong> <a class="ltr-num" href="tel:+213563516895">+213 563 516 895</a></li>
        </ul>
      </section>

      <section id="article-2" class="legal-article">
        <h3><span>المادة 2</span> الموضوع ونطاق التطبيق</h3>
        <p>تحدّد هذه الشروط العامة للاستخدام والبيع كيفيات الولوج إلى الموقع الإلكتروني لشركة EL DJOUAL DISTRIBUTION واستخدامه، وكذا الشروط العامة المطبّقة على العلاقات التجارية بين الشركة وعملائها المحترفين.</p>
        <p>يهدف الموقع إلى عرض المنتجات التي تسوّقها EL DJOUAL DISTRIBUTION، وتمكين المحترفين من تصفح الكتالوج، والتواصل مع الفرق التجارية للحصول على المعلومات ومعرفة التوفر وعروض الأسعار.</p>
        <p>يترتب على كل طلب تجاري أو طلبية أو معاملة تُجرى مع EL DJOUAL DISTRIBUTION قبول الشروط الخاصة المتفق عليها بين الطرفين.</p>
      </section>

      <section id="article-3" class="legal-article">
        <h3><span>المادة 3</span> استخدام الموقع الإلكتروني</h3>
        <p>الولوج إلى الموقع متاح لكل شخص يرغب في الاطلاع على المعلومات المتعلقة بمنتجات الشركة وأنشطتها.</p>
        <p>يلتزم المستخدم بما يلي:</p>
        <ul class="legal-bullets">
          <li>تقديم معلومات دقيقة عند استخدام استمارات التواصل.</li>
          <li>عدم استخدام الموقع لأغراض احتيالية أو غير مشروعة.</li>
          <li>عدم المساس بسير عمل الموقع أو بأمنه.</li>
          <li>عدم نسخ أو استغلال محتويات الموقع دون ترخيص مسبق.</li>
        </ul>
        <p>تحتفظ EL DJOUAL DISTRIBUTION بحق تعديل أو تعليق أو إيقاف بعض وظائف الموقع مؤقتاً لأسباب تقنية أو للصيانة أو للأمن.</p>
      </section>

      <section id="article-4" class="legal-article">
        <h3><span>المادة 4</span> عرض المنتجات</h3>
        <p>تتمثل المنتجات المعروضة على الموقع أساساً في الهواتف المحمولة ومنتجات سامسونج الأخرى المقترحة للتوزيع.</p>
        <p>تحرص EL DJOUAL DISTRIBUTION على تقديم معلومات دقيقة ومحيّنة حول مراجع المنتجات والخصائص التقنية والموديلات والإصدارات المتاحة والصور والأوصاف والتوفر التجاري.</p>
        <p>تُعرض الصور الفوتوغرافية والرسوم التوضيحية والأوصاف على سبيل الإرشاد فقط وقد تختلف قليلاً عن المنتجات المسوّقة فعلياً.</p>
        <p>لا يشكّل وجود منتج في الكتالوج ضماناً لتوفره الفوري أو الدائم.</p>
        <p>تحتفظ الشركة بحق تعديل كتالوجها ومراجعها وتشكيلتها تبعاً لظروف التموين وتطور عرضها التجاري.</p>
      </section>

      <section id="article-5" class="legal-article">
        <h3><span>المادة 5</span> الأسعار والعروض التجارية</h3>
        <p>تُبلَّغ أسعار المنتجات إلى العملاء المحترفين عبر عرض سعر أو عرض تجاري أو فاتورة أولية (بروفورما) أو أي سند تجاري مناسب آخر.</p>
        <p>قد تختلف التسعيرات تبعاً للكميات المطلوبة والمراجع والموديلات المختارة وتوفر المخزون وشروط التموين والشروط التجارية المتفق عليها مع العميل.</p>
        <p>ما لم يُنص على خلاف ذلك، تُعبَّر الأسعار المبلَّغة بالدينار الجزائري (DZD).</p>
        <p>الأسعار والتخفيضات والشروط الخاصة المطبّقة هي تلك المؤكَّدة في العرض التجاري أو الوثيقة التعاقدية المقبولة من الطرفين.</p>
        <p>يوضّح كل عرض تجاري، بالقدر المطبّق، مدة صلاحيته والرسوم المحتملة وشروط التسديد.</p>
      </section>

      <section id="article-6" class="legal-article">
        <h3><span>المادة 6</span> طلبات الاستفسار والطلبيات</h3>
        <p>يمكن للعملاء المحترفين توجيه طلباتهم عبر الهاتف أو البريد الإلكتروني أو استمارة التواصل أو مباشرةً لدى المصلحة التجارية.</p>
        <p>قد تتعلق الطلبات بتوفر المنتجات، والأسعار المهنية، والكميات المتاحة، وشروط التوصيل، وكيفيات الدفع، والعروض التجارية المخصصة.</p>
        <p>لا يشكّل طلب الاستفسار أو طلب السعر طلبية نهائية ملزمة.</p>
        <p>تخضع كل طلبية لتأكيد كتابي من طرف EL DJOUAL DISTRIBUTION، ولا سيما بواسطة عرض سعر مقبول أو فاتورة أولية مصادق عليها أو أي وثيقة تجارية أخرى يتفق عليها الطرفان.</p>
        <p>تحتفظ الشركة بحق طلب معلومات إضافية تتعلق بالعميل قبل تأكيد أي طلبية.</p>
      </section>

      <section id="article-7" class="legal-article">
        <h3><span>المادة 7</span> شروط الدفع</h3>
        <p>تُحدَّد كيفيات الدفع باتفاق مشترك بين EL DJOUAL DISTRIBUTION والعميل المحترف.</p>
        <p>وفقاً للشروط التجارية المتفق عليها، يمكن تسديد المستحقات ولا سيما عن طريق التحويل البنكي، أو الإيداع البنكي، أو الصك، أو الدفع النقدي ضمن الحدود والشروط المنصوص عليها في التنظيم المعمول به، أو أي وسيلة دفع أخرى مرخّصة قانوناً ومقبولة من الطرفين.</p>
        <p>تُحدَّد كيفيات الدفع وآجال الاستحقاق والتسبيقات المحتملة في عرض السعر أو الفاتورة الأولية أو الفاتورة المعنية.</p>
        <p>ما لم يوجد اتفاق كتابي مخالف، يجب التسديد وفقاً لآجال الاستحقاق المتفق عليها بين الطرفين.</p>
        <p>قد يترتب على أي تأخر في الدفع، ضمن الشروط المنصوص عليها في التنظيم المعمول به والالتزامات التعاقدية، تعليق الطلبيات الجديدة أو عمليات التوصيل الجارية.</p>
      </section>

      <section id="article-8" class="legal-article">
        <h3><span>المادة 8</span> التوصيل واستلام المنتجات</h3>
        <p>تُحدَّد شروط التوصيل عند تأكيد الطلبية، وتوضّح على وجه الخصوص مكان التوصيل والآجال التقديرية وكيفيات النقل ومصاريف التوصيل المحتملة ومسؤوليات كل طرف.</p>
        <p>تُعطى الآجال المعلنة على سبيل الإرشاد فقط، ما لم يوجد التزام كتابي مخالف.</p>
        <p>تلتزم EL DJOUAL DISTRIBUTION بإعلام العميل بأي صعوبة هامة قد تؤثر على عملية التوصيل.</p>
        <p>عند استلام البضائع، يُدعى العميل المحترف إلى التحقق من الكمية والمرجع والحالة الظاهرة للمنتجات.</p>
        <p>يجب الإبلاغ عن أي خلل ملاحظ في أقرب الآجال لدى الشركة، مرفقاً بالمبررات اللازمة، دون الإخلال بالحقوق المنصوص عليها في التشريع المعمول به.</p>
      </section>

      <section id="article-9" class="legal-article">
        <h3><span>المادة 9</span> الضمان التجاري لمدة 12 شهراً</h3>
        <p>تستفيد المنتجات التي تسوّقها EL DJOUAL DISTRIBUTION من ضمان تجاري لمدة اثني عشر (12) شهراً، وفقاً للشروط المطبّقة على كل منتج ووثائق الضمان المسلَّمة للعميل.</p>
        <p>يسري مفعول الضمان ابتداءً من تاريخ الشراء أو الفوترة، وفقاً للكيفيات الموضّحة في وثيقة الضمان.</p>
        <p>قد يتطلب التكفل بطلب الضمان تقديم فاتورة الشراء، وشهادة الضمان عند الاقتضاء، وتحديد المنتج ورقمه التسلسلي أو رمز IMEI، وكذا احترام شروط الاستعمال والصيانة الخاصة بالشركة المصنّعة.</p>
        <p>يغطي الضمان عيوب التشغيل أو التصنيع المعترف باندراجها ضمن الضمان، وفقاً للشروط المعمول بها.</p>
        <p>يُستثنى من الضمان على وجه الخصوص، في الحدود المسموح بها تنظيمياً: الأضرار الناتجة عن سوء الاستعمال، والصدمات والسقوط والأضرار الفيزيائية، والأضرار الناجمة عن السوائل أو التعرض غير الملائم للرطوبة، والتدخلات أو الإصلاحات التي ينجزها أشخاص غير معتمدين، والأعطال الناتجة عن عدم احترام توصيات الشركة المصنّعة.</p>
        <p>تُدرس كل طلبات التكفل وفقاً لطبيعة العطل وشروط الضمان المطبّقة.</p>
        <p>لا يحدّ هذا الضمان التجاري من الضمانات القانونية المحتملة التطبيق ولا يحلّ محلها.</p>
      </section>

      <section id="article-10" class="legal-article">
        <h3><span>المادة 10</span> الإرجاع والشكاوى</h3>
        <p>يجب توجيه كل طلب إرجاع أو شكوى كتابياً إلى المصلحة التجارية لشركة EL DJOUAL DISTRIBUTION، مع تحديد مرجع المنتج ورقم الفاتورة أو وصل التسليم وطبيعة الإشكال المصادَف والمبررات والصور المفيدة عند الاقتضاء.</p>
        <p>لا يجوز إجراء أي إرجاع تجاري دون موافقة مسبقة من الشركة ودون تعليمات تتعلق بكيفيات الإرجاع.</p>
        <p>تُدرس الطلبات وفقاً لطبيعة الإشكال وشروط البيع المتفق عليها والضمانات المطبّقة.</p>
        <p>يجب أن تكون المنتجات المُرجَعة مرفقة بجميع الملحقات والوثائق اللازمة لتحديدها ومعالجتها.</p>
        <p>تخضع عمليات الإرجاع المرتبطة بخطأ في الطلب أو تغيير في الرأي أو طلب تجاري خاص للموافقة الكتابية المسبقة من الشركة.</p>
      </section>

      <section id="article-11" class="legal-article">
        <h3><span>المادة 11</span> المسؤولية</h3>
        <p>تبذل EL DJOUAL DISTRIBUTION الوسائل المعقولة لضمان دقة المعلومات المنشورة على موقعها وحسن سير خدماتها.</p>
        <p>ومع ذلك، لا تضمن الشركة الخلو التام من الأخطاء أو الانقطاعات أو الصعوبات التقنية.</p>
        <p>لا يمكن تحميل الشركة المسؤولية عن الأضرار الناتجة عن استخدام احتيالي للموقع، أو سوء استخدام المعلومات المنشورة، أو حدث خارجي خارج عن إرادتها.</p>
        <p>لا ينطبق هذا التحديد على المسؤوليات التي لا يجوز استبعادها أو تقييدها بموجب التشريع الجزائري.</p>
      </section>

      <section id="article-12" class="legal-article">
        <h3><span>المادة 12</span> حماية المعطيات الشخصية</h3>
        <p>في إطار أنشطتها التجارية، قد تقوم EL DJOUAL DISTRIBUTION بجمع بعض المعلومات المتعلقة بالمستخدمين وبعملائها المحترفين.</p>
        <p>قد تشمل المعطيات المجمَّعة على وجه الخصوص الاسم واللقب لممثل الشركة أو جهة الاتصال التجارية، واسم الشركة، وأرقام الهاتف، وعنوان البريد الإلكتروني، والعنوان المهني، والمعلومات اللازمة لمعالجة الطلبات التجارية والطلبيات.</p>
        <p>تُستخدم هذه المعلومات للرد على طلبات الاستفسار، وإعداد العروض التجارية وعروض الأسعار، ومتابعة الطلبيات، وتسيير العلاقة التجارية، والوفاء بالالتزامات الإدارية والمحاسبية والقانونية.</p>
        <p>تلتزم EL DJOUAL DISTRIBUTION باتخاذ التدابير اللازمة لحماية المعطيات الشخصية من أي ولوج أو استخدام أو إفشاء غير مرخّص به.</p>
        <p>لا تُبلَّغ المعطيات إلا للأشخاص أو الهيئات المؤهلة، في حدود ما هو ضروري لأغراض المعالجة ووفقاً للتنظيم المعمول به.</p>
        <p>يتمتع الأشخاص المعنيون بالحقوق المنصوص عليها في التشريع الجزائري المتعلق بحماية المعطيات الشخصية، ولا سيما حقوق الإعلام والولوج والتصحيح، وعند توفر الشروط القانونية، حق الاعتراض أو المسح.</p>
        <p>يمكن توجيه أي طلب يتعلق بالمعطيات الشخصية إلى: <a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a>.</p>
        <p>تُنجز عمليات معالجة المعطيات وفقاً للقانون رقم 18-07 المؤرخ في 10 جوان 2018، المعدّل والمتمّم.</p>
      </section>

      <section id="article-13" class="legal-article">
        <h3><span>المادة 13</span> الملكية الفكرية</h3>
        <p>تخضع جميع العناصر الواردة في الموقع، ولا سيما النصوص والصور والشعارات والرسوم التوضيحية والغرافيك والعروض والمحتويات، للأحكام المطبّقة في مجال الملكية الفكرية.</p>
        <p>يُمنع أي نسخ أو تمثيل أو نشر أو تعديل أو استغلال، كلي أو جزئي، دون ترخيص مسبق من أصحاب الحقوق المعنيين.</p>
        <p>تبقى العلامات التجارية والشعارات والأسماء التجارية التابعة لأطراف ثالثة ملكاً لأصحابها المعنيين.</p>
        <p>يهدف ذكر علامة سامسونج وعرض منتجاتها حصراً إلى التعريف بالمنتجات المسوّقة، ولا يعني بالضرورة أن الموقع أو الشركة تابعة لشركة Samsung Electronics أو تمثّل هذه العلامة بصفة رسمية.</p>
      </section>

      <section id="article-14" class="legal-article">
        <h3><span>المادة 14</span> الروابط والخدمات الخارجية</h3>
        <p>قد يتضمن الموقع روابط تحيل إلى منصات أو مواقع إلكترونية تابعة لأطراف ثالثة.</p>
        <p>لا تتحكم EL DJOUAL DISTRIBUTION في محتوى هذه المنصات الخارجية أو سياسات الخصوصية أو الممارسات الخاصة بها.</p>
        <p>يتم الولوج إلى هذه الخدمات تحت مسؤولية المستخدم ووفقاً للشروط الخاصة بكل منصة.</p>
      </section>

      <section id="article-15" class="legal-article">
        <h3><span>المادة 15</span> القوة القاهرة</h3>
        <p>لا يتحمل أي من الطرفين المسؤولية عن تأخر أو عدم تنفيذ التزاماته إذا كان ذلك ناتجاً عن حالة قوة قاهرة معترف بها في التشريع الجزائري.</p>
        <p>قد تشمل هذه الحالات على وجه الخصوص الكوارث الطبيعية والحرائق والفيضانات والنزاعات والقرارات الإدارية والانقطاعات الكبرى في النقل أو الأحداث غير المتوقعة والخارجة عن إرادة الطرفين.</p>
        <p>يجب على الطرف المعني إعلام الطرف الآخر في أقرب الآجال واتخاذ التدابير المعقولة للحد من آثار الحدث.</p>
      </section>

      <section id="article-16" class="legal-article">
        <h3><span>المادة 16</span> تعديل الشروط العامة</h3>
        <p>تحتفظ EL DJOUAL DISTRIBUTION بحق تعديل هذه الشروط العامة في أي وقت، ولا سيما لمراعاة التطورات التشريعية أو التنظيمية أو التجارية أو التقنية.</p>
        <p>النسخة المطبّقة هي تلك المنشورة على الموقع بتاريخ الاطلاع عليه أو تلك المقبولة صراحةً في إطار علاقة تعاقدية.</p>
        <p>لا تمسّ التعديلات المدخلة على الشروط العامة بالالتزامات التعاقدية المبرمة مسبقاً، ما لم يتفق الطرفان على خلاف ذلك أو يقتضِ القانون غير ذلك.</p>
      </section>

      <section id="article-17" class="legal-article">
        <h3><span>المادة 17</span> القانون الواجب التطبيق وتسوية النزاعات</h3>
        <p>تخضع هذه الشروط العامة للقانون الجزائري.</p>
        <p>في حال نشوب نزاع يتعلق بتفسيرها أو تنفيذها أو بعلاقة تجارية، يلتزم الطرفان بالبحث أولاً عن حل ودي.</p>
        <p>وفي حال تعذّر التوصل إلى اتفاق ودي، يُعرض النزاع على الجهات القضائية الجزائرية المختصة نوعياً وإقليمياً، وفقاً لقواعد الاختصاص المعمول بها.</p>
      </section>

      <section id="article-18" class="legal-article">
        <h3><span>المادة 18</span> قبول الشروط العامة</h3>
        <p>يترتب على تصفح الموقع واستخدامه الاطلاع على هذه الشروط العامة للاستخدام.</p>
        <p>كما تخضع كل علاقة تجارية وكل طلبية تُبرم مع EL DJOUAL DISTRIBUTION للشروط التجارية الخاصة المقبولة من الطرفين.</p>
        <p>لأي استفسار يتعلق بهذه الشروط العامة، يمكن للمستخدمين والعملاء المحترفين التواصل مع الشركة عبر وسائل الاتصال المبينة أدناه.</p>
      </section>

      <div class="legal-contact-card cgv-signature-card">
        <strong>EL DJOUAL DISTRIBUTION</strong>
        <span>03 شارع محمد مدور، بيل فيو، الحراش، الجزائر العاصمة، الجزائر</span>
        <span><a class="ltr-num" href="mailto:contact@eldjoual.com">contact@eldjoual.com</a> &nbsp;|&nbsp; <a class="ltr-num" href="tel:+213563516895">+213 563 516 895</a></span>
        <span>توزيع الهواتف المحمولة ومنتجات سامسونج في الجزائر.</span>
      </div>
    `
  };

  let currentLang = "fr";
  const getDict = () => TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  function renderCgvDocument() {
    const dir = currentLang === "ar" ? "rtl" : "ltr";
    const tocNav = $("#cgvTocNav");
    if (tocNav) {
      tocNav.innerHTML = CGV_TOCS[currentLang] || CGV_TOCS.fr;
      tocNav.setAttribute("lang", currentLang);
      tocNav.setAttribute("dir", dir);
    }
    const doc = $("#cgvDocument");
    if (doc) {
      doc.innerHTML = CGV_DOCS[currentLang] || CGV_DOCS.fr;
      doc.setAttribute("lang", currentLang);
      doc.setAttribute("dir", dir);
    }
  }

  function applyLanguage(lang, persist = true) {
    currentLang = TRANSLATIONS[lang] ? lang : "fr";
    const dict = getDict();

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.meta.title;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    $$("[data-i18n]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });
    $$("[data-i18n-aria]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18nAria);
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    $$(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const toggle = $("#mobileMenuToggle");
    if (toggle) {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", isOpen ? dict.nav.closeMenu : dict.nav.openMenu);
    }

    renderCgvDocument();

    if (persist) {
      try {
        localStorage.setItem("eldjoualLang", currentLang);
      } catch (error) {
        // Ignore storage errors.
      }
    }
  }

  function initHeaderAndMenu() {
    const header = $("#siteHeader");
    const syncHeader = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });

    const menu = $("#mobileMenu");
    const toggle = $("#mobileMenuToggle");
    if (!menu || !toggle) return;

    const setOpen = open => {
      const dict = getDict();
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      menu.toggleAttribute("inert", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? dict.nav.closeMenu : dict.nav.openMenu);
    };

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", event => {
      if (event.target.closest("a, button")) setOpen(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) setOpen(false);
    });
  }

  const printBtn = $("#printCgv");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  $$(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang && btn.dataset.lang !== currentLang) {
        applyLanguage(btn.dataset.lang, true);
      }
    });
  });

  let savedLang = "fr";
  try {
    const stored = localStorage.getItem("eldjoualLang");
    if (stored && TRANSLATIONS[stored]) savedLang = stored;
  } catch (error) {
    // Default to French.
  }

  initHeaderAndMenu();
  applyLanguage(savedLang, false);
})();
