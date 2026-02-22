import { schemes } from "../data/schemes";

const normalizeIncome = (value) => {
  if (!value) {
    return 0;
  }

  if (typeof value === "number") {
    return value;
  }

  const cleaned = String(value).toLowerCase().replace(/,/g, "").trim();
  const numberPart = cleaned.match(/\d+/)?.[0];

  if (!numberPart) {
    return 0;
  }

  const parsed = Number(numberPart);
  if (cleaned.includes("lakh")) {
    return parsed * 100000;
  }
  return parsed;
};

export const filterSchemes = (profile) => {
  const age = Number(profile.age || 0);
  const income = normalizeIncome(profile.income);
  const statuses = profile.statuses || [];
  const categoryText = String(profile.category || "").toLowerCase();

  const selected = new Set();

  if (age > 60) {
    selected.add("senior-pension");
  }

  if (income > 0 && income < 200000) {
    selected.add("pm-awas");
    selected.add("ayushman");
  }

  if (statuses.includes("bpl")) {
    selected.add("pm-awas");
    selected.add("ayushman");
  }

  if (statuses.includes("labor")) {
    selected.add("e-shram");
    selected.add("shram-yogi");
  }

  if (statuses.includes("farmer")) {
    selected.add("pm-awas");
    selected.add("ayushman");
  }

  if (
    statuses.includes("student") ||
    categoryText.includes("student") ||
    categoryText.includes("विद्यार्थी") ||
    categoryText.includes("छात्र")
  ) {
    selected.add("nsp-scholarship");
    selected.add("pm-vidya");
  }

  if (statuses.includes("widow")) {
    selected.add("widow-pension");
  }

  if (statuses.includes("divyang")) {
    selected.add("divyang-sahayata");
  }

  if (selected.size === 0) {
    selected.add("pm-awas");
    selected.add("ayushman");
  }

  return schemes.filter((scheme) => selected.has(scheme.id));
};
