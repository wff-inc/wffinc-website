import { createContext, useContext, useState, ReactNode } from "react";

type Language = "ja" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ja: {
    // Navigation
    "nav.top": "TOP",
    "nav.company": "COMPANY",
    "nav.privacy": "PRIVACY",
    "nav.contact": "CONTACT",
    
    // Hero Section
    "hero.title1": "デジタルで繋ぐ価値を、",
    "hero.title2": "自然へ還元する",
    "hero.subtitle1": "豊かな社会・世界・未来",
    "hero.subtitle2": "めぐり巡る、循環、つながり",
    "hero.cta.company": "会社概要を見る",
    "hero.cta.contact": "お問い合わせ",
    "hero.scroll": "SCROLL",
    
    // Concept Section
    "concept.label": "CONCEPT",
    "concept.title": "私たちの想い",
    "concept.description": "より良い生活につながる最新技術を活用し、豊かに楽しく生きる社会づくりを提案。事業活動によって生まれる価値を未来を生きる子供たちのため自然保護活動へ還元し、人と自然が調和して豊かに生きられる持続可能な社会の実現に取り組んでいます。",
    "concept.circulation.title": "めぐり巡る循環",
    "concept.circulation.desc": "いまと未来と過去をつなぎ、持続可能な価値を創造します",
    "concept.technology.title": "人とテクノロジー",
    "concept.technology.desc": "最新技術を活用し、より良い生活を実現します",
    "concept.harmony.title": "自然との調和",
    "concept.harmony.desc": "事業価値を自然保護活動へ還元し、豊かな未来を築きます",
    
    // Business Section
    "business.label": "BUSINESS",
    "business.title": "事業内容",
    "business.description": "テクノロジーと創造性を融合し、持続可能な未来の実現に向けた多角的な事業を展開しています。",
    "business.ai.title": "AI開発事業",
    "business.ai.desc": "より豊かな生活を実現するためのAI技術の研究開発と社会実装",
    "business.content.title": "コンテンツ企画制作事業",
    "business.content.desc": "ARTと文化を軸に新しい体験を創出するクリエイティブ事業",
    "business.platform.title": "プラットフォーム運営事業",
    "business.platform.desc": "新たな価値と創造性を社会へ届けるデジタルプラットフォーム",
    "business.healthcare.title": "ヘルスケア事業",
    "business.healthcare.desc": "生活と健康をつなぎ人々のウェルビーイングを支えるインナーケア・ライフサポート",
    "business.aisim.title": "AISIM支援事業",
    "business.aisim.desc": "次世代の通信インフラ導入を支援し、デジタル社会の基盤を構築",
    
    // CTA Section
    "cta.title": "お気軽にお問い合わせください",
    "cta.description": "事業に関するご質問、パートナーシップのご相談など、お気軽にお問い合わせください。",
    "cta.contact": "お問い合わせ",
    "cta.company": "会社概要",
    
    // Company Page
    "company.label": "COMPANY",
    "company.title": "会社概要",
    "company.hero.description": "デジタルで繋ぐ価値を、自然へ還元する。持続可能な社会の実現に向けて取り組んでいます。",
    "company.info.title": "基本情報",
    "company.info.name.label": "会社名",
    "company.info.name.value": "株式会社WFF",
    "company.info.address.label": "本店所在地",
    "company.info.address.value": "東京都港区台場一丁目5番1号",
    "company.info.capital.label": "資本金",
    "company.info.capital.value": "1,000万円",
    "company.info.ceo.label": "代表取締役",
    "company.info.ceo.value": "伊藤道弘、水野晃侍",
    "company.info.business.label": "事業内容",
    "company.info.business.value": "AI開発事業、コンテンツ企画制作事業、プラットフォーム運営事業、ヘルスケア事業、AISIM支援事業",
    "company.vision.title": "企業理念",
    "company.vision.vision.title": "ビジョン",
    "company.vision.vision.desc": "テクノロジーと自然が調和する持続可能な社会を実現し、未来の子供たちに豊かな地球を残します。",
    "company.vision.mission.title": "ミッション",
    "company.vision.mission.desc": "最新技術を活用した豊かな生活の実現と、事業価値の自然保護活動への還元を通じて、人と自然の共生を促進します。",
    "company.access.title": "アクセス",
    "company.access.address": "東京都港区台場一丁目5番1号",
    "company.access.station": "ゆりかもめ「お台場海浜公園駅」より徒歩3分",
    
    // Privacy Page
    "privacy.label": "PRIVACY POLICY",
    "privacy.title": "プライバシーポリシー",
    "privacy.intro": "株式会社WFF（以下「当社」といいます）は、お客様の個人情報保護の重要性を認識し、以下の方針に基づき個人情報の保護に努めます。",
    "privacy.section1.title": "1. 個人情報の取得",
    "privacy.section1.content": "当社は、適法かつ公正な手段により、必要な範囲で個人情報を取得します。個人情報を取得する際には、利用目的を明確にし、その目的の達成に必要な範囲内で取得いたします。",
    "privacy.section2.title": "2. 個人情報の利用目的",
    "privacy.section2.content": "当社は、取得した個人情報を以下の目的で利用いたします。",
    "privacy.section2.item1": "お問い合わせへの対応",
    "privacy.section2.item2": "サービスの提供および運営",
    "privacy.section2.item3": "サービスに関するご案内",
    "privacy.section2.item4": "契約の履行および管理",
    "privacy.section2.item5": "法令に基づく対応",
    "privacy.section3.title": "3. 個人情報の第三者提供",
    "privacy.section3.content": "当社は、法令に定める場合を除き、お客様の同意を得ることなく、個人情報を第三者に提供することはありません。",
    "privacy.section4.title": "4. 個人情報の管理",
    "privacy.section4.content": "当社は、個人情報の正確性を保ち、これを安全に管理いたします。個人情報の紛失、破壊、改ざん及び漏洩等を防止するため、適切なセキュリティ対策を実施いたします。",
    "privacy.section5.title": "5. 個人情報の開示・訂正・削除",
    "privacy.section5.content": "お客様ご本人から個人情報の開示、訂正、削除等のご請求があった場合には、ご本人であることを確認のうえ、合理的な期間内に対応いたします。",
    "privacy.section6.title": "6. プライバシーポリシーの変更",
    "privacy.section6.content": "当社は、必要に応じて本プライバシーポリシーを変更することがあります。変更した場合には、本ウェブサイトにて公表いたします。",
    "privacy.section7.title": "7. お問い合わせ窓口",
    "privacy.section7.content": "個人情報の取扱いに関するお問い合わせは、お問い合わせフォームよりご連絡ください。",
    "privacy.date": "制定日：2024年1月1日",
    "privacy.company": "株式会社WFF",
    
    // Contact Page
    "contact.label": "CONTACT",
    "contact.title": "お問い合わせ",
    "contact.description": "事業に関するご質問、パートナーシップのご相談など、お気軽にお問い合わせください。",
    "contact.form.company": "会社名",
    "contact.form.company.placeholder": "株式会社〇〇",
    "contact.form.name": "お名前",
    "contact.form.name.placeholder": "山田 太郎",
    "contact.form.email": "メールアドレス",
    "contact.form.email.placeholder": "example@email.com",
    "contact.form.message": "お問い合わせ内容",
    "contact.form.message.placeholder": "お問い合わせ内容をご記入ください",
    "contact.form.privacy": "ご入力いただいた個人情報は、",
    "contact.form.privacy.link": "プライバシーポリシー",
    "contact.form.privacy.suffix": "に基づき適切に管理いたします。",
    "contact.form.submit": "送信する",
    "contact.form.submitting": "送信中...",
    "contact.form.required": "*",
    "contact.success.title": "送信完了",
    "contact.success.message": "お問い合わせいただきありがとうございます。担当者より折り返しご連絡いたします。",
    "contact.success.new": "新しいお問い合わせ",
    "contact.info.company.title": "会社情報",
    "contact.info.company.name": "株式会社WFF",
    "contact.info.company.zip": "〒135-0091",
    "contact.info.company.address": "東京都港区台場一丁目5番1号",
    "contact.info.hours.title": "営業時間",
    "contact.info.hours.weekday": "平日 9:00 - 18:00",
    "contact.info.hours.holiday": "土日祝日は休業",
    "contact.toast.title": "お問い合わせを受け付けました",
    "contact.toast.description": "担当者より折り返しご連絡いたします。",
    
    // Footer
    "footer.description": "デジタルで繋ぐ価値を、自然へ還元する。豊かな社会・世界・未来の実現に取り組んでいます。",
    "footer.nav": "ナビゲーション",
    "footer.company": "会社情報",
    "footer.company.name": "株式会社WFF",
    "footer.company.zip": "〒135-0091",
    "footer.company.address": "東京都港区台場一丁目5番1号",
    "footer.copyright": "株式会社WFF. All rights reserved.",
  },
  en: {
    // Navigation
    "nav.top": "TOP",
    "nav.company": "COMPANY",
    "nav.privacy": "PRIVACY",
    "nav.contact": "CONTACT",
    
    // Hero Section
    "hero.title1": "Connecting digital value,",
    "hero.title2": "returning it to nature",
    "hero.subtitle1": "A prosperous society, world, and future",
    "hero.subtitle2": "Circulation, connection, sustainability",
    "hero.cta.company": "About Us",
    "hero.cta.contact": "Contact",
    "hero.scroll": "SCROLL",
    
    // Concept Section
    "concept.label": "CONCEPT",
    "concept.title": "Our Philosophy",
    "concept.description": "We propose the creation of a society where people can live richly and enjoyably by utilizing cutting-edge technology. We are committed to realizing a sustainable society where people and nature can coexist in harmony by returning the value created through our business activities to nature conservation for the children of the future.",
    "concept.circulation.title": "Sustainable Circulation",
    "concept.circulation.desc": "Connecting the present, future, and past to create sustainable value",
    "concept.technology.title": "People & Technology",
    "concept.technology.desc": "Utilizing cutting-edge technology to realize a better life",
    "concept.harmony.title": "Harmony with Nature",
    "concept.harmony.desc": "Contributing business value to nature conservation for a prosperous future",
    
    // Business Section
    "business.label": "BUSINESS",
    "business.title": "Our Business",
    "business.description": "We develop multifaceted businesses aimed at realizing a sustainable future by fusing technology and creativity.",
    "business.ai.title": "AI Development",
    "business.ai.desc": "Research, development and social implementation of AI technology for a richer life",
    "business.content.title": "Content Planning & Production",
    "business.content.desc": "Creative business creating new experiences centered on ART and culture",
    "business.platform.title": "Platform Operations",
    "business.platform.desc": "Digital platforms delivering new value and creativity to society",
    "business.healthcare.title": "Healthcare",
    "business.healthcare.desc": "Inner care and life support connecting life and health to support people's well-being",
    "business.aisim.title": "AISIM Support",
    "business.aisim.desc": "Supporting the introduction of next-generation communication infrastructure",
    
    // CTA Section
    "cta.title": "Get in Touch",
    "cta.description": "For questions about our business or partnership inquiries, please feel free to contact us.",
    "cta.contact": "Contact Us",
    "cta.company": "About Us",
    
    // Company Page
    "company.label": "COMPANY",
    "company.title": "Company Overview",
    "company.hero.description": "Connecting digital value and returning it to nature. Working towards a sustainable society.",
    "company.info.title": "Basic Information",
    "company.info.name.label": "Company Name",
    "company.info.name.value": "WFF Inc.",
    "company.info.address.label": "Head Office",
    "company.info.address.value": "1-5-1 Daiba, Minato-ku, Tokyo",
    "company.info.capital.label": "Capital",
    "company.info.capital.value": "10,000,000 JPY",
    "company.info.ceo.label": "Representative Directors",
    "company.info.ceo.value": "Michihiro Ito, Koji Mizuno",
    "company.info.business.label": "Business",
    "company.info.business.value": "AI Development, Content Planning & Production, Platform Operations, Healthcare, AISIM Support",
    "company.vision.title": "Corporate Philosophy",
    "company.vision.vision.title": "Vision",
    "company.vision.vision.desc": "We aim to realize a sustainable society where technology and nature coexist in harmony, leaving a rich planet for future generations.",
    "company.vision.mission.title": "Mission",
    "company.vision.mission.desc": "We promote the coexistence of people and nature through realizing a rich life using the latest technology and contributing business value to nature conservation.",
    "company.access.title": "Access",
    "company.access.address": "1-5-1 Daiba, Minato-ku, Tokyo",
    "company.access.station": "3 min walk from Odaiba-kaihinkoen Station (Yurikamome)",
    
    // Privacy Page
    "privacy.label": "PRIVACY POLICY",
    "privacy.title": "Privacy Policy",
    "privacy.intro": "WFF Inc. (hereinafter referred to as 'the Company') recognizes the importance of protecting customers' personal information and strives to protect personal information based on the following policy.",
    "privacy.section1.title": "1. Collection of Personal Information",
    "privacy.section1.content": "The Company collects personal information by lawful and fair means within the necessary scope. When collecting personal information, we clearly state the purpose of use and collect it within the scope necessary to achieve that purpose.",
    "privacy.section2.title": "2. Purpose of Use",
    "privacy.section2.content": "The Company uses the collected personal information for the following purposes:",
    "privacy.section2.item1": "Responding to inquiries",
    "privacy.section2.item2": "Provision and operation of services",
    "privacy.section2.item3": "Information about services",
    "privacy.section2.item4": "Contract fulfillment and management",
    "privacy.section2.item5": "Compliance with laws and regulations",
    "privacy.section3.title": "3. Third-Party Disclosure",
    "privacy.section3.content": "The Company will not provide personal information to third parties without the customer's consent, except as required by law.",
    "privacy.section4.title": "4. Management of Personal Information",
    "privacy.section4.content": "The Company maintains the accuracy of personal information and manages it safely. We implement appropriate security measures to prevent loss, destruction, falsification, and leakage of personal information.",
    "privacy.section5.title": "5. Disclosure, Correction, and Deletion",
    "privacy.section5.content": "When customers request disclosure, correction, or deletion of their personal information, we will respond within a reasonable period after confirming their identity.",
    "privacy.section6.title": "6. Changes to Privacy Policy",
    "privacy.section6.content": "The Company may change this Privacy Policy as necessary. Any changes will be announced on this website.",
    "privacy.section7.title": "7. Contact Information",
    "privacy.section7.content": "For inquiries regarding the handling of personal information, please contact us through the inquiry form.",
    "privacy.date": "Established: January 1, 2024",
    "privacy.company": "WFF Inc.",
    
    // Contact Page
    "contact.label": "CONTACT",
    "contact.title": "Contact Us",
    "contact.description": "For questions about our business or partnership inquiries, please feel free to contact us.",
    "contact.form.company": "Company Name",
    "contact.form.company.placeholder": "Company Inc.",
    "contact.form.name": "Name",
    "contact.form.name.placeholder": "John Doe",
    "contact.form.email": "Email",
    "contact.form.email.placeholder": "example@email.com",
    "contact.form.message": "Message",
    "contact.form.message.placeholder": "Please enter your inquiry",
    "contact.form.privacy": "Your personal information will be managed appropriately based on our ",
    "contact.form.privacy.link": "Privacy Policy",
    "contact.form.privacy.suffix": ".",
    "contact.form.submit": "Send Message",
    "contact.form.submitting": "Sending...",
    "contact.form.required": "*",
    "contact.success.title": "Message Sent",
    "contact.success.message": "Thank you for your inquiry. We will get back to you shortly.",
    "contact.success.new": "New Inquiry",
    "contact.info.company.title": "Company Information",
    "contact.info.company.name": "WFF Inc.",
    "contact.info.company.zip": "135-0091",
    "contact.info.company.address": "1-5-1 Daiba, Minato-ku, Tokyo",
    "contact.info.hours.title": "Business Hours",
    "contact.info.hours.weekday": "Weekdays 9:00 - 18:00",
    "contact.info.hours.holiday": "Closed on weekends and holidays",
    "contact.toast.title": "Inquiry Received",
    "contact.toast.description": "We will get back to you shortly.",
    
    // Footer
    "footer.description": "Connecting digital value and returning it to nature. Working towards a prosperous society, world, and future.",
    "footer.nav": "Navigation",
    "footer.company": "Company Info",
    "footer.company.name": "WFF Inc.",
    "footer.company.zip": "135-0091",
    "footer.company.address": "1-5-1 Daiba, Minato-ku, Tokyo",
    "footer.copyright": "WFF Inc. All rights reserved.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ja");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
