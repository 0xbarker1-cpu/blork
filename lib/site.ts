export const site = {
  name: "Blork Trading Company",
  legal: "Blork Trading Company LLC",
  url: "https://blorktrading.example",
  description:
    "Blork Trading Company LLC is a privately held physical merchant of crude oil, natural gas, and refined products, and a supplier of intermodal chassis and tank equipment. Headquarters in Wilmington, Delaware.",
  email: {
    trading: "trading@blorktrading.com",
    equipment: "equipment@blorktrading.com",
    careers: "careers@blorktrading.com",
    hse: "hse@blorktrading.com",
    credit: "credit@blorktrading.com",
  },
  phone: {
    main: "+1 (302) 555-0140",
    mainHref: "tel:+13025550140",
    trading: "+1 (302) 555-0148",
    tradingHref: "tel:+13025550148",
    equipment: "+1 (302) 555-0162",
    equipmentHref: "tel:+13025550162",
    hse: "+1 (302) 555-0199",
    hseHref: "tel:+13025550199",
  },
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/logistics", label: "Logistics" },
  { href: "/sustainability", label: "HSE" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;
