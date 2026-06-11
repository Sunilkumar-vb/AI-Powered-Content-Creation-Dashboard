import { useState } from "react";
import { Sparkles, Wand2, Hash, Type, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type Suggestion = { kind: string; items: string[] };

const titles = [
  "10 Proven Ways to Skyrocket Your Engagement",
  "The Untold Secret Behind Viral Content in 2026",
  "How AI is Quietly Reshaping the Creator Economy",
];
const hashtags = ["#content", "#ai", "#marketing", "#growth", "#creators", "#socialmedia", "#strategy"];
const improvements = [
  "Tighten your opening sentence — lead with a bold claim instead of context.",
  "Replace passive voice in paragraph 2 with active verbs for momentum.",
  "Add a concrete example or stat after your main point to build credibility.",
  "End with a clear CTA — what should the reader do next?",
];

export function AiPanel() {
  const [loading, setLoading] = useState<string | null>(null);
  const [result, setResult] = useState<Suggestion | null>(null);

  const run = (kind: string, items: string[]) => {
    setLoading(kind);
    setResult(null);
    setTimeout(() => {
      setResult({ kind, items });
      setLoading(null);
    }, 900);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="default" className="gap-2">
          <Sparkles className="h-4 w-4" /> AI Assistant
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" /> AI Suggestions
          </SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-2 mt-4 px-4">
          <Button variant="outline" className="justify-start gap-2" onClick={() => run("Improvements", improvements)}>
            <Wand2 className="h-4 w-4" /> Improve Content
          </Button>
          <Button variant="outline" className="justify-start gap-2" onClick={() => run("Titles", titles)}>
            <Type className="h-4 w-4" /> Generate Titles
          </Button>
          <Button variant="outline" className="justify-start gap-2" onClick={() => run("Hashtags", [hashtags.join(" ")])}>
            <Hash className="h-4 w-4" /> Suggest Hashtags
          </Button>
        </div>
        <div className="mt-6 flex-1 overflow-auto px-4 pb-4">
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground p-4">
              <Loader2 className="h-4 w-4 animate-spin" /> Generating {loading.toLowerCase()}...
            </div>
          )}
          {result && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold">{result.kind}</h3>
              <ul className="space-y-2">
                {result.items.map((it, i) => (
                  <li key={i} className="rounded-md border bg-muted/30 p-3 text-sm leading-relaxed">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!loading && !result && (
            <p className="text-sm text-muted-foreground text-center mt-12 px-6">
              Pick an action above and our AI will give you suggestions in seconds.
            </p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}