// Service copy shared by the Home and Services pages. No rates, guarantees or policies here:
// anything the business has not confirmed is marked with `placeholder`.
export const SERVICES = [
  {
    id: "gold-buying",
    title: "Gold Buying in Bengaluru",
    summary:
      "We buy all forms of gold, including jewellery, coins and bars, after assessing weight and purity in front of you. You receive money in exchange for your gold.",
    details: [
      "Bring any form of gold — including jewellery, coins or bars — to the Dhanika office.",
      "Please carry your Aadhaar card and a valid photo ID.",
      "Weight and purity are assessed and explained to you.",
      "If you choose to proceed, you receive money in exchange for your gold.",
    ],
    placeholder: "",
  },
  {
    id: "pledged-gold",
    title: "Pledged Gold Release Assistance",
    summary:
      "Have gold pledged with a bank or finance company? Dhanika Gold Company offers financial assistance to help you close your outstanding gold loan and recover your pledged gold. Depending on the situation, the amount may be settled directly with the lender or provided to the customer. The pledged gold is received by Dhanika in exchange for the funds provided.",
    details: [
      "Financial assistance to help close your outstanding gold loan with a bank or finance company.",
      "Depending on the situation, the amount may be settled directly with the lender or provided to you.",
      "Dhanika receives the pledged gold in exchange for the funds provided.",
    ],
    placeholder: "",
  },
  {
    id: "other-services",
    title: "Gold Valuation & Other Services",
    summary: "Speak to us about indicative valuation, purity checks and other gold-related requirements.",
    details: ["Indicative valuation of your gold.", "General guidance on your gold-related needs."],
    placeholder: "",
  },
] as const;
