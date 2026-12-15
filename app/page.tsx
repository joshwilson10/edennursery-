import { WireframePage } from "@/components/wireframe/WireframePage";
import { HomeHero } from "@/components/sections/HomeHero";

// Home: text + reel-sized video/photo at the top, then 10 categories.
export default function HomePage() {
  return <WireframePage title="Home" hero={<HomeHero />} count={10} boxes={{ 5: 1, 7: 4, 8: 4, 9: 4, 10: 1 }} />;
}
