import type { PaymentType } from "@/lib/catalog/types";
import type { PaymentTypeCopy } from "../pt-BR/paymentMethodTypes";

export const paymentTypeCopy: Record<PaymentType, PaymentTypeCopy> = {
  instantaneo: {
    name: "Instant payment",
    plural: "Instant payments",
    steps: (method) => [
      ["The buyer chooses " + method, "At checkout, in their currency."],
      ["They pay in their banking app", "They use a QR code, payment code or key to pay in seconds."],
      ["Confirmation comes through immediately", "Access is unlocked as soon as payment is confirmed."],
    ],
    benefits: [
      ["Confirmation in seconds", "Payment is confirmed without waiting for it to clear."],
      ["No credit card needed", "Buyers can pay from their bank account without relying on a credit limit."],
      ["Fewer declines", "Approval from a card issuer isn’t required."],
    ],
  },
  dinheiro: {
    name: "Cash and payment code",
    shortName: "Cash",
    plural: "Cash and payment codes",
    steps: (method) => [
      ["The buyer chooses " + method, "Checkout generates a payment code on the spot."],
      ["They pay wherever they prefer", "At a store, branch, ATM or in their banking app before the due date."],
      ["Payment is confirmed", "Access is unlocked automatically when the payment clears."],
    ],
    benefits: [
      ["Reach buyers who pay without cards", "Many buyers use cash. Offering this method lets them complete the purchase."],
      ["A clear payment deadline", "Buyers get a code and a due date. The sale counts once payment is confirmed."],
      ["No card chargebacks", "Buyers make the payment themselves using the code."],
    ],
  },
  banco: {
    name: "Bank payment",
    plural: "Bank payments",
    steps: (method) => [
      ["The buyer chooses " + method, "They select their bank if needed."],
      ["They confirm with their bank", "Using their usual credentials in the banking app or online banking."],
      ["They return to an approved purchase", "Payment is confirmed and access is unlocked."],
    ],
    benefits: [
      ["A familiar banking experience", "Buyers pay in an environment they already know."],
      ["No card needed", "Pay directly from a bank account, with no credit limit or card details."],
      ["Less fraud", "The buyer’s bank handles authentication."],
    ],
  },
  carteira: {
    name: "Digital wallet",
    plural: "Digital wallets",
    steps: (method) => [
      ["The buyer chooses " + method, "They don’t need to enter card details."],
      ["They confirm on their phone", "They use biometrics, a password or a PIN in the app they already use."],
      ["Approved in seconds", "The purchase is confirmed and access is unlocked."],
    ],
    benefits: [
      ["A tap instead of a form", "Fewer fields to fill out means less checkout abandonment."],
      ["Protected card details", "The wallet stores the card, and the buyer authenticates on their own device."],
      ["A familiar payment method", "Buyers can pay the way they do every day."],
    ],
  },
  debito: {
    name: "Direct debit",
    plural: "Direct debits",
    steps: () => [
      ["The buyer authorizes the debit", "They provide their account details and authorize the charge once."],
      ["The amount is debited on the scheduled date", "No card or manual payment is needed."],
      ["Future billing cycles repeat", "The authorization covers future charges, which works well for subscriptions."],
    ],
    benefits: [
      ["Built for subscriptions", "Expired cards can’t interrupt recurring payments."],
      ["No card limit", "Payments come directly from the bank account."],
      ["Predictable payments", "Buyers know when and how much will be debited."],
    ],
  },
  parcelado: {
    name: "Buy now, pay later",
    plural: "Buy now, pay later",
    steps: (method) => [
      ["The buyer chooses " + method, "They see the installment schedule before confirming."],
      ["Approval is immediate", "The buyer works directly with " + method + " without using a credit card."],
      ["Access starts and installments continue", method + " manages the installments."],
    ],
    benefits: [
      ["Make larger purchases easier", "Installments address price concerns without a discount."],
      ["No credit card needed", "Reach buyers who don’t have enough available credit or who prefer to pay without a card."],
      ["Less checkout abandonment", "Buyers who hesitate at the full price can complete the purchase in installments."],
    ],
  },
  movel: {
    name: "Mobile money",
    plural: "Mobile money",
    steps: (method) => [
      ["The buyer chooses " + method, "They enter their mobile number."],
      ["They confirm on their phone", "They use their PIN in a message or in their provider’s app."],
      ["Approved in seconds", "Payment comes from the mobile balance and access is unlocked."],
    ],
    benefits: [
      ["A way many people already pay", "Across much of Africa, mobile money takes the place of a bank account."],
      ["No card or bank account needed", "A mobile money balance is enough."],
      ["Instant confirmation", "The buyer approves the payment using their PIN."],
    ],
  },
  cartao: {
    name: "Card",
    plural: "Cards",
    steps: () => [
      ["The buyer enters their card details", "They enter them once, in a checkout in their own language."],
      ["Their bank confirms when needed", "The issuer can request 3DS authentication."],
      ["A decline can be retried", "Smart Multitry reprocesses the payment with another acquirer in milliseconds."],
    ],
    benefits: [
      ["Accepted worldwide", "Cards work in every country supported by checkout."],
      ["97% approval", "Smart Multitry gives one-off declines a second chance."],
      ["AI fraud prevention", "Fraud is blocked and legitimate buyers can continue."],
    ],
  },
};
