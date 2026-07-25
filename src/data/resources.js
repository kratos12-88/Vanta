import { NotebookPen, Ruler, ListChecks, BrainCircuit, BookOpenText, Library } from "lucide-react";

export const resources = [
  {
    icon: NotebookPen,
    title: "Trading Journal Template",
    description: "A structured template covering setup, reason for entry, risk taken, and process adherence.",
    format: "Spreadsheet template",
  },
  {
    icon: Ruler,
    title: "Risk Calculator",
    description: "See the interactive Position Size Calculator below to estimate size from your own risk figures.",
    format: "Interactive tool",
    anchor: "#calculator",
  },
  {
    icon: ListChecks,
    title: "Pre-Trade Checklist",
    description: "A short checklist to run through before every entry, built to catch plan deviations early.",
    format: "PDF checklist",
  },
  {
    icon: BrainCircuit,
    title: "Trading Psychology Guide",
    description: "An introductory guide to recognising emotional interference and building session routines.",
    format: "Guide",
  },
  {
    icon: BookOpenText,
    title: "Beginner Glossary",
    description: "Plain-language definitions of the terms used throughout the curriculum and market insights.",
    format: "Reference",
  },
  {
    icon: Library,
    title: "Recommended Reading List",
    description: "A short list of books on market structure, risk, and trading psychology worth your time.",
    format: "Reading list",
  },
];
