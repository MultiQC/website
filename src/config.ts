// Global configuration variables

export const SITE_TITLE = "MultiQC";
export const SITE_AUTHOR = "Seqera Labs";
export const SITE_DESCRIPTION =
  "Aggregate results from bioinformatics analyses across many samples into a single report";

export type Heading = { text: string; slug: string; depth: number };
export type NavLink = { text: string; text_sm?: string; slug: string };
export type NavItem = NavLink | { text: string; items: NavLink[] };
