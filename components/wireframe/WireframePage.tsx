import type { ReactNode } from "react";
import { Slide } from "./Slide";
import { Category } from "./Category";

/**
 * Standard page: slide with the page name, then categories 1..count.
 * Pass `content={{ 2: <MyForm /> }}` to put real content inside a category,
 * and `boxes={{ 1: 4 }}` to change how many placeholder boxes a category shows.
 */
export function WireframePage({
  title, count = 3, content = {}, boxes = {}, hero,
}: {
  title: string;
  /** Replaces the default slide at the top */
  hero?: ReactNode;
  count?: number;
  content?: Record<number, ReactNode>;
  boxes?: Record<number, number>;
}) {
  return (
    <>
      {hero ?? <Slide title={title} />}
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <Category key={n} n={n} boxes={boxes[n]}>{content[n]}</Category>
      ))}
    </>
  );
}
