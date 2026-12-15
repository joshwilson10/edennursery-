// PAST PROJECTS GALLERY
// To add a photo:
//   1. Upload it to public/images/projects/  (e.g. backyard-garden.jpg)
//   2. Put its path in `src` below:  src: "/images/projects/backyard-garden.jpg"
// Leave `src` empty ("") to show a placeholder. Add or remove lines to change how many there are.

export type Project = { src: string; title: string; caption: string };

export const projects: Project[] = Array.from({ length: 20 }, (_, i) => ({
  src: "",
  title: `Project ${i + 1}`,
  caption: "Example text Example text Example text",
}));
