import { SharePage } from "@/components/share/SharePage";
import { ClientOnly } from "@/components/ui/ClientOnly";

export default function ShareRoute() {
  return (
    <ClientOnly fallback={<div className="min-h-screen bg-ink-950" />}>
      <SharePage />
    </ClientOnly>
  );
}
