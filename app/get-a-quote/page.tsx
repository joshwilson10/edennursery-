import { WireframePage } from "@/components/wireframe/WireframePage";
import { QuoteForm } from "./QuoteForm";

export const metadata = { title: "Get a Quote" };

export default function GetAQuotePage() {
  return <WireframePage title="Get a Quote" count={3} content={{ 1: <QuoteForm /> }} />;
}
