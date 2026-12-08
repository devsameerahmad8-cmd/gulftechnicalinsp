/**
 * Training categories for the rich grid on /services/training —
 * the 16 categories on the Times United training page
 * (tuvinsp.com/training/), in TU's order. Grid data only (title,
 * icon, link); the course lists live in lib/trainingCourses.ts,
 * word for word from each TU category page.
 *
 * `slug` is the GTI sub-page slug under /services/training/.
 * Two categories have NO separate TU page that could be found
 * (checked tuvinsp.com search and the /training/<slug>-courses/
 * pattern — 404): Height & Rescue and Environmental Protection.
 * Their pages show the TU training-hub intro plus GTI contact
 * instead — no course list is invented. (Auditing & Inspection
 * DOES have a TU page — tuvinsp.com/training/auditing-and-
 * inspection/ — and its two Level 3 courses are in
 * lib/trainingCourses.ts.)
 */

export interface TrainingCategory {
  /** GTI sub-page slug, e.g. "health-and-safety-courses". */
  slug: string;
  title: string;
  /** Own icon key, see components/TrainingCategories.tsx. */
  icon: string;
  /** Two-line card title. */
  lines: [string, string?];
}

export const trainingCategories: TrainingCategory[] = [
  { slug: "health-and-safety-courses", title: "Health & Safety", icon: "health-safety", lines: ["Health &", "Safety"] },
  { slug: "first-aid-courses", title: "First Aid", icon: "first-aid", lines: ["First Aid"] },
  { slug: "fire-safety-courses", title: "Fire Safety", icon: "fire-safety", lines: ["Fire Safety"] },
  { slug: "food-safety-courses", title: "Food Safety", icon: "food-safety", lines: ["Food Safety"] },
  { slug: "risk-assessment-courses", title: "Risk Assessment", icon: "risk-assessment", lines: ["Risk", "Assessment"] },
  { slug: "height-and-rescue-courses", title: "Height & Rescue", icon: "height-rescue", lines: ["Height &", "Rescue"] },
  { slug: "manual-handling-courses", title: "Manual Handling", icon: "manual-handling", lines: ["Manual", "Handling"] },
  { slug: "lead-auditor-courses", title: "Lead Auditor", icon: "lead-auditor", lines: ["Lead Auditor"] },
  { slug: "accident-investigation-courses", title: "Accident Investigation", icon: "accident-investigation", lines: ["Accident", "Investigation"] },
  { slug: "working-in-confined-spaces-courses", title: "Working in Confined Spaces", icon: "working-in-confined-spaces", lines: ["Working in", "Confined Spaces"] },
  { slug: "teaching-and-training-courses", title: "Teaching & Training", icon: "teaching-training", lines: ["Teaching &", "Training"] },
  { slug: "environmental-protection-courses", title: "Environmental Protection", icon: "environmental-protection", lines: ["Environmental", "Protection"] },
  { slug: "rigging-and-slinging-courses", title: "Rigging & Slinging", icon: "rigging-slinging", lines: ["Rigging &", "Slinging"] },
  { slug: "scaffolding-safety-courses", title: "Scaffolding Safety", icon: "scaffolding-safety", lines: ["Scaffolding", "Safety"] },
  { slug: "operator-training-courses", title: "Operator Training", icon: "operator-training", lines: ["Operator", "Training"] },
  { slug: "auditing-and-inspection-courses", title: "Auditing & Inspection", icon: "auditing-inspection", lines: ["Auditing &", "Inspection"] },
];
