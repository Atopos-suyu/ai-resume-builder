import { ParserPlayground } from "@/components/parser/ParserPlayground";
import { ClientOnly } from "@/components/ui/ClientOnly";

export default function ParserPage() {
  return (
    <ClientOnly fallback={<div className="min-h-screen bg-ink-950" />}>
      <ParserPlayground />
    </ClientOnly>
  );
}
