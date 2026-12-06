/** Stable DOM id for a project card in My Work, e.g. "work-lakehouse-migration". */
export const workCardId = (title: string) =>
  `work-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
