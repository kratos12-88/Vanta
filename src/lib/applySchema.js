import { z } from "zod";

export const applySchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  country: z.string().min(2, "Enter your country"),

  experienceLevel: z.enum(
    ["New to trading", "Less than 1 year", "1–3 years", "3+ years"],
    { errorMap: () => ({ message: "Select your experience level" }) }
  ),
  marketsTraded: z.array(z.string()).min(1, "Select at least one market"),

  goals: z.string().min(10, "Tell us a little more about your goals (10+ characters)"),

  primaryChallenge: z.string().min(10, "Describe your primary challenge (10+ characters)"),

  timeCommitment: z.enum(
    ["Less than 2 hrs/week", "2–5 hrs/week", "5–10 hrs/week", "10+ hrs/week"],
    { errorMap: () => ({ message: "Select your available time commitment" }) }
  ),
  whyJoin: z.string().min(10, "Tell us why you want to join VANTA (10+ characters)"),
  agreeNoGuarantee: z.literal(true, {
    errorMap: () => ({ message: "You must acknowledge this to continue" }),
  }),
  agreeCommit: z.literal(true, {
    errorMap: () => ({ message: "You must acknowledge this to continue" }),
  }),
});

export const stepFields = [
  ["fullName", "email", "country"],
  ["experienceLevel", "marketsTraded"],
  ["goals"],
  ["primaryChallenge"],
  ["timeCommitment", "whyJoin", "agreeNoGuarantee", "agreeCommit"],
  [],
];

export const stepLabels = [
  "Personal Information",
  "Trading Experience",
  "Goals",
  "Current Challenges",
  "Commitment",
  "Review & Submit",
];

export const marketOptions = ["Forex", "Indices", "Commodities", "Crypto", "Stocks", "Other"];

export const applyDefaultValues = {
  fullName: "",
  email: "",
  country: "",
  experienceLevel: undefined,
  marketsTraded: [],
  goals: "",
  primaryChallenge: "",
  timeCommitment: undefined,
  whyJoin: "",
  agreeNoGuarantee: false,
  agreeCommit: false,
};
