// Apps published by Advanta AI. Add a new entry here and its listing,
// privacy policy (/apps/<slug>/privacy) and terms (/apps/<slug>/terms)
// pages are generated automatically.

export type AppEntry = {
  slug: string;
  name: string;
  tagline: string;
  platform: string;
  status: "live" | "coming-soon";
  appStoreUrl?: string;
  websiteUrl?: string;
  // When an app already has its own policy/terms elsewhere, link there
  // instead of generating a page on advanta-ai.com.
  privacyUrl?: string;
  termsUrl?: string;
  effectiveDate: string;
};

export const CONTACT_EMAIL = "hello@advanta-ai.com";
export const COMPANY = "Advanta AI";

export const apps: AppEntry[] = [
  {
    slug: "clutchai",
    name: "ClutchAI",
    tagline:
      "AI sports odds analysis that combines historical data with current trends and matchups. Analysis only — no wagering in the app.",
    platform: "iOS",
    status: "live",
    appStoreUrl: "https://apps.apple.com/us/app/clutchai/id6776046041",
    websiteUrl: "https://clutchai.bet",
    privacyUrl: "https://www.clutchai.bet/privacy",
    termsUrl: "https://www.clutchai.bet/terms",
    effectiveDate: "December 10, 2026",
  },
  {
    slug: "davidegpt",
    name: "DavideGPT",
    tagline:
      "Learn AI tools in 15-minute lessons: ten courses, 581 searchable prompts and a library of guides for ChatGPT, Claude and more.",
    platform: "iOS",
    status: "live",
    appStoreUrl: "https://apps.apple.com/us/app/davidegpt/id6788465367",
    websiteUrl: "https://davidegpt.ai",
    privacyUrl: "https://davidegpt.ai/privacy",
    termsUrl: "https://davidegpt.ai/terms",
    effectiveDate: "December 10, 2026",
  },
  {
    slug: "rostercalls",
    name: "RosterCalls: Fantasy Lineups",
    tagline:
      "Pick two players and get a clear start/sit call for fantasy football, hockey and basketball, with every factor shown.",
    platform: "iOS",
    status: "live",
    appStoreUrl: "https://apps.apple.com/us/app/rostercalls-fantasy-lineups/id6814663490",
    websiteUrl: "https://rostercalls.com",
    privacyUrl: "https://rostercalls.com/privacy",
    effectiveDate: "December 10, 2026",
  },
  {
    slug: "unwind-with-ma-dukes",
    name: "Unwind with Ma Dukes",
    tagline: "An iOS app by Advanta AI.",
    platform: "iOS",
    status: "coming-soon",
    effectiveDate: "December 10, 2026",
  },
  {
    slug: "ds-cannon-blast",
    name: "D's Cannon Blast",
    tagline: "An iOS app by Advanta AI.",
    platform: "iOS",
    status: "coming-soon",
    effectiveDate: "December 10, 2026",
  },
];

export function getApp(slug: string) {
  return apps.find((a) => a.slug === slug);
}

export function privacyHref(app: AppEntry) {
  return app.privacyUrl ?? `/apps/${app.slug}/privacy`;
}

export function termsHref(app: AppEntry) {
  return app.termsUrl ?? `/apps/${app.slug}/terms`;
}

export type LegalSection = { title: string; body: string[] };

export function privacySections(app: AppEntry): LegalSection[] {
  const n = app.name;
  return [
    {
      title: "Who we are",
      body: [
        `${n} (the "App") is published by ${COMPANY} ("we", "us", "our"). This Privacy Policy explains what information the App collects, how we use it, and the choices you have. It applies only to the App. Our website has its own Privacy Policy at advanta-ai.com/privacy.`,
      ],
    },
    {
      title: "Information we collect",
      body: [
        `Information you give us: if the App offers an account, a contact form or a support request, we collect what you choose to enter, such as your name, email address and the content of your message.`,
        `Information stored on your device: settings, preferences and progress may be stored locally on your device so the App works as expected. This information stays on your device unless the App states otherwise.`,
        `Diagnostics and usage: if you have chosen to share data with app developers in your iPhone settings, Apple may provide us with anonymous crash reports and usage statistics. We use these only to fix problems and improve the App.`,
        `Purchases: if the App offers in-app purchases or subscriptions, payment is handled entirely by Apple. We never receive your card number or billing details; we receive only confirmation that a purchase was made.`,
      ],
    },
    {
      title: "How we use information",
      body: [
        `We use information to provide and maintain the App, respond to support requests, fix bugs, understand how the App is used so we can improve it, and comply with legal obligations.`,
        `We do not sell your personal information, and we do not use it to track you across other companies' apps or websites.`,
      ],
    },
    {
      title: "Sharing",
      body: [
        `We share information only with service providers that help us run the App (for example, Apple for distribution and payments, and hosting or analytics providers if the App uses them), each bound to use it only on our behalf; when required by law; or to protect the rights and safety of our users and others. If ${COMPANY} is involved in a merger or sale, information may transfer as part of that transaction under this policy.`,
      ],
    },
    {
      title: "Data retention and deletion",
      body: [
        `We keep personal information only as long as needed for the purposes above. Data stored on your device is removed when you delete the App. To ask us to delete any information we hold about you, including an account if the App offers one, email ${CONTACT_EMAIL} and we will respond within 30 days.`,
      ],
    },
    {
      title: "Children",
      body: [
        `The App is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has given us personal information, contact us and we will delete it.`,
      ],
    },
    {
      title: "Security",
      body: [
        `We use reasonable technical and organizational measures, including encryption in transit, to protect information. No method of storage or transmission is completely secure.`,
      ],
    },
    {
      title: "Your rights",
      body: [
        `Depending on where you live (for example, California or the European Economic Area), you may have the right to access, correct, delete or receive a copy of your personal information, and to object to certain processing. Email ${CONTACT_EMAIL} to make a request.`,
      ],
    },
    {
      title: "Changes to this policy",
      body: [
        `We may update this policy from time to time. The "Effective" date above shows when it last changed. Continued use of the App after an update means you accept the revised policy.`,
      ],
    },
    {
      title: "Contact",
      body: [`Questions about this policy? Email ${CONTACT_EMAIL}.`],
    },
  ];
}

export function termsSections(app: AppEntry): LegalSection[] {
  const n = app.name;
  return [
    {
      title: "Agreement",
      body: [
        `These Terms of Use ("Terms") are an agreement between you and ${COMPANY} for your use of ${n} (the "App"). By downloading or using the App you agree to these Terms. If you do not agree, do not use the App.`,
      ],
    },
    {
      title: "License",
      body: [
        `We grant you a limited, personal, non-exclusive, non-transferable, revocable license to use the App on Apple-branded devices you own or control, as permitted by the Usage Rules in the Apple Media Services Terms and Conditions.`,
        `You may not copy, modify, reverse engineer, resell or distribute the App, or use it for any unlawful purpose.`,
      ],
    },
    {
      title: "Your conduct",
      body: [
        `You agree not to misuse the App, interfere with its operation, attempt to access it by unauthorized means, or use it to harm others. We may suspend or end your access if you break these Terms.`,
      ],
    },
    {
      title: "Purchases",
      body: [
        `Any in-app purchases or subscriptions are processed by Apple and are subject to Apple's terms. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period, and you can manage or cancel them in your Apple ID settings. Refund requests are handled by Apple.`,
      ],
    },
    {
      title: "Intellectual property",
      body: [
        `The App and all of its content, design, graphics and trademarks belong to ${COMPANY} or its licensors and are protected by law. These Terms do not give you any ownership rights.`,
      ],
    },
    {
      title: "Privacy",
      body: [
        `Our handling of your information is described in the ${n} Privacy Policy, which is part of these Terms.`,
      ],
    },
    {
      title: "Disclaimers",
      body: [
        `The App is provided "as is" and "as available", without warranties of any kind to the fullest extent permitted by law. We do not guarantee the App will be uninterrupted or error-free. The App is for general entertainment and personal use and is not professional, medical or financial advice.`,
      ],
    },
    {
      title: "Limitation of liability",
      body: [
        `To the fullest extent permitted by law, ${COMPANY} is not liable for any indirect, incidental, special or consequential damages, or for any loss of data or profits, arising from your use of the App. Our total liability for any claim related to the App is limited to the amount you paid for it, if any.`,
      ],
    },
    {
      title: "Apple terms",
      body: [
        `These Terms are between you and ${COMPANY} only, not Apple. Apple is not responsible for the App, its content, maintenance or support, or for any product claims, and has no warranty obligation beyond refunding the purchase price (if any) if the App fails to conform to an applicable warranty. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you. You confirm you are not located in a country subject to a U.S. Government embargo and are not on any U.S. Government list of prohibited or restricted parties.`,
      ],
    },
    {
      title: "Changes and termination",
      body: [
        `We may update the App or these Terms at any time. The "Effective" date above shows the latest version. You may stop using the App at any time by deleting it.`,
      ],
    },
    {
      title: "Governing law",
      body: [
        `These Terms are governed by the laws of the United States and the state in which ${COMPANY} is based, without regard to conflict-of-law rules.`,
      ],
    },
    {
      title: "Contact",
      body: [`Questions about these Terms? Email ${CONTACT_EMAIL}.`],
    },
  ];
}
