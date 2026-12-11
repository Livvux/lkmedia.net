export const portal = "https://billing.stripe.com/p/login/5kAeXIct123hdcQ9AA";
export const catalog = {
  monitor: {
    link: "plink_1Ulc0kJ3L2AI7fPZToazgpfK",
    url: "https://buy.stripe.com/14A8wQ4nIcihfBye2yeAg0s",
    slug: "website-monitoring",
    mode: "subscription",
    amount: 2900,
    price: "price_1UlbudJ3L2AI7fPZmgQtsVPB",
  },
  review: {
    link: "plink_1Ulc0lJ3L2AI7fPZ1pSYMzHU",
    url: "https://buy.stripe.com/9B628saM63LLdtq7EaeAg0t",
    slug: "bewertungsassistent",
    mode: "payment",
    amount: 14900,
    price: "price_1UlbukJ3L2AI7fPZnxZyzZfr",
  },
} as const;
export type Setup =
  | { kind: "monitor"; host: string; form: boolean }
  | { kind: "review"; company: string; link: string; color: string };
