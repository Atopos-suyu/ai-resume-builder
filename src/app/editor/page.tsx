import { EditorShell } from "@/components/editor/EditorShell";
import { ClientOnly } from "@/components/ui/ClientOnly";

export default function EditorPage() {
  return (
    <ClientOnly fallback={<div className="min-h-screen bg-[#eef1f6]" />}>
      <EditorShell />
    </ClientOnly>
  );
}
