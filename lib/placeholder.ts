// Wireframe placeholder text. Change EXAMPLE to change it everywhere.
export const EXAMPLE = "Example text";

/** "Example text Example text …" repeated n times */
export const ex = (n = 1) => Array.from({ length: n }, () => EXAMPLE).join(" ");
