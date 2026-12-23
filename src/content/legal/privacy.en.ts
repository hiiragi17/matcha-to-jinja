import type { LegalDocument } from "./types";

export const privacyEn: LegalDocument = {
  title: "Privacy Policy",
  description: "Privacy Policy of Matcha to Jinja.",
  eyebrow: "PRIVACY POLICY",
  lead: 'The operator of Matcha to Jinja ("we") sets out the following Privacy Policy (the "Policy") on the personal information of users.',
  notice:
    "This English translation is provided for reference. If there is any discrepancy between the Japanese and English versions, the Japanese version prevails.",
  sections: [
    {
      heading: "1. Information we collect from you",
      paragraphs: ["This site collects the following information from you."],
      list: [
        "Email address",
        "The ID you use on external services (Google and LINE), and other information that you allow to be disclosed to linked services through the privacy settings of those external services",
        "Identification information generated using cookies",
        "Your activity on this site, such as time spent and browsing history (including access logs such as IP address, pages viewed and browser information)",
        "Location information, when you use the nearby search feature",
        "The content of reviews you post",
      ],
    },
    {
      heading: "2. Purposes of using your information",
      paragraphs: ["This site uses the information collected from you for the following purposes."],
      list: [
        "To accept registrations for this site, verify your identity and authenticate you",
        "To manage your usage history, such as favorites and reviews",
        "To analyze your activity on this site and use it to maintain and improve this site",
        "To provide services that use location information, such as the nearby search feature",
        "To respond to your inquiries",
        "To respond to acts that violate the Terms of Use of this site or laws and regulations",
        "To notify you of changes to, or the suspension or end of, this site",
        "Otherwise, to provide, maintain, protect and improve this site",
      ],
    },
    {
      heading: "3. Cookies",
      paragraphs: [
        "This site uses cookies to manage your login state (session management) and to remember your display language. You can disable cookies in your browser settings, but some features may then become unavailable.",
      ],
    },
    {
      heading: "4. Security control measures",
      paragraphs: [
        "If you contact us at the address given at the end of this Policy, we will answer individually, to the extent possible, about the security control measures this site has taken for the information collected from you.",
      ],
    },
    {
      heading: "5. Provision to third parties",
      paragraphs: [
        "This site does not provide personal data collected from you to third parties without your prior consent, except in the following cases.",
      ],
      list: [
        "When the operator of this site changes",
        "Any other case in which provision to a third party is lawfully permitted by law",
      ],
    },
    {
      heading: "6. External services",
      paragraphs: [
        "This site uses the Google Maps API, and Google's services apply when maps are displayed.",
        "The login feature uses Google and LINE OAuth.",
        "Please also check the privacy policy of each service.",
      ],
    },
    {
      heading: "7. Changes to this Policy",
      paragraphs: [
        "This site may change the content of this Policy as necessary. Changes take effect from the time they are posted on this page.",
      ],
    },
    {
      heading: "8. Contact",
      paragraphs: [
        "If you wish to have your information disclosed, corrected, suspended from use or deleted, please contact us through an Issue on the GitHub repository. This site is an unofficial fan site run by an individual and does not handle personal information as a business, so we may ask to exchange messages with you to confirm the details of your request.",
      ],
    },
  ],
  dateLine: "Last updated: August 2026",
};
