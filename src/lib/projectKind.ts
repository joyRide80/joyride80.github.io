/** Home page groups, in display order. Change a label here to rename the group. */
export const PROJECT_KINDS = [
  { id: "product", label: "Products" },
  { id: "experiment", label: "Experiments" },
] as const;

export type ProjectKind = (typeof PROJECT_KINDS)[number]["id"];
