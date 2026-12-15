import { WireframePage } from "@/components/wireframe/WireframePage";

export const metadata = { title: "Past Projects" };

export default function PastProjectsPage() {
  return <WireframePage title="Past Projects" count={3} boxes={{ 1: 6, 2: 3, 3: 1 }} />;
}
