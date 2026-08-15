import { LandingPage } from "@/components/landing/LandingPage";
import { ClientOnly } from "@/components/ui/ClientOnly";

export default function HomePage() {
  return (
    <ClientOnly
      fallback={<div className="min-h-screen bg-ink-950" />}
    >
      <LandingPage />
    </ClientOnly>
  );
}
