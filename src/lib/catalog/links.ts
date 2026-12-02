import type { CatalogGroup } from "./types";

export const signupHref = "https://login.mundpay.com/register";
export const loginHref = "https://login.mundpay.com/login";
export const ordersHref = "https://orders.mundpay.com/";
export const contactHref = "https://api.whatsapp.com/send/?phone=%2B5521988294968&text&type=phone_number&app_absent=0";
export const helpHref = "/me-ajuda";
export const blogHref = "https://mundpay.com/blog";
export const supportEmailHref = "mailto:suporte@mundpay.com";

export function groupHref(group: CatalogGroup) {
  if (group === "global") return "/cobertura";
  if (group === "company") return "/sobre";
  return "/checkout";
}
