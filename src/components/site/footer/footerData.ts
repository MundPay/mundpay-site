export const appStoreHref = "https://apps.apple.com/br/app/mundpay-mobile/id6744820317?l=en-GB";
export const playStoreHref = "https://play.google.com/store/apps/details?id=com.mundpay.mundpay";
export const mundUsaOfficeAddress = "2295 S Hiawassee Rd, Ste 401, Orlando, FL 32835";

export const offices = [
  {
    flag: "us",
    text: "MUND USA LLC | EIN: 32-0819366 | Address: 1160 HERON SOUND DR STE 50 APOPKA, FL 32703",
  },
  {
    flag: "us",
    text: "MUNDPAY LLC EIN: 36-5099929 | Address: 169 Madison Avenue - New York, NY 10016 US",
  },
  {
    flag: "eu",
    text: "MundP Tech OÜ - 17270502 | Address: Harju maakond, Tallinn, Lasnamäe linnaosa, Ruunaoja tn 3, 11415",
  },
  {
    flag: "us",
    text: `Mund USA LLC | EIN: 32-0819366 | Address: ${mundUsaOfficeAddress}`,
  },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/mundpay/", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/mundpay", icon: "facebook" },
  { label: "YouTube", href: "https://www.youtube.com/@mundpaybr", icon: "youtube" },
] as const;
