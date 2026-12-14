import { WireframePage } from "@/components/wireframe/WireframePage";

// Home: slide + 10 categories (same order as the reference site's home page).
export default function HomePage() {
  return <WireframePage title="Home" count={10} boxes={{ 5: 1, 7: 4, 8: 4, 9: 4, 10: 1 }} />;
}
