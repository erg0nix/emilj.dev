const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "11 Oct 2026". UTC, so the date matches the frontmatter wherever the site is built.
export const formatDate = (date: Date) =>
  `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

// "2026-10-11", for <time datetime>.
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
