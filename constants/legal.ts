/**
 * The legal pages, /privacy-policy and /terms. Their text comes from Skyron
 * after legal review, word for word; don't reword it here. A page whose text
 * isn't here yet (null) answers 404, and every link to it (footer, the line
 * under the forms) stays hidden.
 *
 * Fill one in as headings and paragraphs (see ArticleNode in
 * constants/types.ts). In a paragraph, "\n" starts a new line.
 */
import type { LegalDoc } from "./types";

export const PRIVACY_POLICY: LegalDoc | null = {
  seo: {
    title: "Privacy Policy | Skyron",
    description:
      "How Skyron collects, uses, stores and protects personal information from its website, advertising campaigns, enquiry forms and business communications.",
  },
  h1: "Privacy Policy",
  intro: "**SKYRON INTERACTIVE TECHNOLOGIES LLC**\nDubai, United Arab Emirates",
  dateLabel: "Effective Date:",
  updated: "2026-12-18",
  body: [
    { h2: "1. Introduction" },
    {
      p: "Skyron Interactive Technologies LLC (“Skyron”, “we”, “our” or “us”) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store and protect information obtained through our website, advertising campaigns, lead generation forms and business communications.",
    },

    { h2: "2. Information We Collect" },
    {
      p: "We may collect the following information when you visit our website, submit an enquiry or interact with our advertisements:",
    },
    {
      ul: [
        "Full name",
        "Email address",
        "Telephone number",
        "Company name and designation",
        "Project requirements and specifications",
        "Estimated project budget and timeline",
        "Business location",
        "Website usage and device information",
        "Other information voluntarily provided by you",
      ],
    },

    { h2: "3. How We Use Your Information" },
    { p: "We may use your information to:" },
    {
      ul: [
        "Respond to enquiries and project requirements.",
        "Provide consultations, proposals and quotations.",
        "Communicate regarding our products and services.",
        "Manage business relationships and project opportunities.",
        "Improve our website, services and customer experience.",
        "Measure and optimise advertising campaign performance.",
        "Comply with applicable legal and regulatory obligations.",
      ],
    },

    { h2: "4. Google Ads and Lead Generation" },
    { p: "We may collect information through Google Ads lead forms and other digital advertising platforms." },
    {
      p: "Information submitted through these forms may be used by Skyron to contact you regarding your enquiry, understand your project requirements and provide relevant business solutions.",
    },
    { p: "Google and other advertising platforms may process information in accordance with their respective privacy policies." },

    { h2: "5. Cookies and Analytics" },
    {
      p: "Our website may use cookies, analytics tools and advertising technologies to understand visitor behaviour, improve website functionality and measure marketing performance.",
    },
    { p: "You may manage or disable cookies through your browser settings or applicable consent controls." },

    { h2: "6. Information Sharing" },
    { p: "We do not sell your personal information." },
    {
      p: "We may share relevant information with authorised employees, technology providers, service partners and professional advisers where necessary to respond to enquiries, deliver services, operate our business or comply with legal obligations.",
    },

    { h2: "7. Data Security" },
    {
      p: "We take reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, loss, alteration or disclosure.",
    },

    { h2: "8. Data Retention" },
    {
      p: "Personal information is retained only for as long as reasonably necessary to fulfil the purposes for which it was collected, maintain legitimate business records and comply with applicable legal requirements.",
    },

    { h2: "9. Your Privacy Rights" },
    {
      p: "Subject to applicable laws, you may request access to, correction or deletion of your personal information. You may also withdraw consent where processing is based on consent, object to certain processing activities or request to stop receiving marketing communications.",
    },

    { h2: "10. International Data Transfers" },
    {
      p: "Where necessary, personal information may be processed outside the United Arab Emirates by authorised service providers or business partners, subject to applicable data protection requirements.",
    },

    { h2: "11. Third-Party Websites" },
    {
      p: "Our website may contain links to external websites. Skyron is not responsible for the privacy practices or content of third-party websites.",
    },

    { h2: "12. Changes to This Privacy Policy" },
    {
      p: "We may update this Privacy Policy periodically. Any changes will be published on this page with the revised effective date.",
    },

    { h2: "13. Contact Us" },
    { p: "For privacy-related enquiries or requests concerning your personal information, please contact:" },
    { p: "**Skyron Interactive Technologies LLC**\nAl Khabeesi, Deira, Dubai, United Arab Emirates" },
    {
      p: "Email: [hello@skyron.me](mailto:hello@skyron.me)\nPhone: [+971 50 874 2345](tel:+971508742345)\nWebsite: [https://skyron.me](https://skyron.me)",
    },
  ],
};

export const TERMS: LegalDoc | null = null;
