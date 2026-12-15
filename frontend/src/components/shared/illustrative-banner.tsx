import { Info } from "lucide-react";

interface IllustrativeBannerProps {
  message?: string;
}

export function IllustrativeBanner({
  message = "Preview mode: displaying illustrative demonstration data. Live FastAPI, Supabase Auth, and Gemini RAG connections integrate in Phases 04–08.",
}: IllustrativeBannerProps) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-3.5 py-2.5 text-xs text-muted-foreground">
      <Info className="mt-0.5 size-4 shrink-0 text-indigo-500" />
      <p>{message}</p>
    </div>
  );
}
