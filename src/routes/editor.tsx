import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Editor } from "@/components/Editor";
import { AiPanel } from "@/components/AiPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Save, Trash2, FileText, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/editor")({
  head: () => ({ meta: [{ title: "Content Editor — Lumen AI" }] }),
  component: EditorPage,
});

function EditorPage() {
  const { projects, addContent, updateContent, deleteContent } = useStore();
  const [projectId, setProjectId] = useState<string>(projects[0]?.id ?? "");
  const project = projects.find((p) => p.id === projectId);
  const [contentId, setContentId] = useState<string | null>(project?.contents[0]?.id ?? null);
  const content = project?.contents.find((c) => c.id === contentId) ?? null;
  const [title, setTitle] = useState(content?.title ?? "");
  const [body, setBody] = useState(content?.body ?? "");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!project) return;
    const first = project.contents[0];
    setContentId(first?.id ?? null);
  }, [projectId]);

  useEffect(() => {
    setTitle(content?.title ?? "");
    setBody(content?.body ?? "");
  }, [contentId]);

  const filtered = useMemo(
    () => (project?.contents ?? []).filter((c) => c.title.toLowerCase().includes(q.toLowerCase())),
    [project, q],
  );

  const save = () => {
    if (!project || !content) return;
    updateContent(project.id, content.id, { title, body });
    toast.success("Saved");
  };

  const create = () => {
    if (!project) return;
    const c = addContent(project.id, "Untitled draft");
    if (c) setContentId(c.id);
  };

  return (
    <AppShell title="Content Editor">
      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <Card className="h-fit">
          <CardContent className="p-4 space-y-3">
            <Select value={projectId} onValueChange={setProjectId}>
              <SelectTrigger><SelectValue placeholder="Select project" /></SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search drafts" className="pl-9" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <Button className="w-full gap-2" onClick={create} disabled={!project}>
              <Plus className="h-4 w-4" /> New Draft
            </Button>
            <div className="space-y-1 max-h-96 overflow-auto -mx-1">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setContentId(c.id)}
                  className={`w-full text-left rounded-md px-3 py-2 text-sm transition-colors flex items-center gap-2 ${
                    contentId === c.id ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{c.title}</span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-6">No drafts</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 min-w-0">
          {content ? (
            <>
              <div className="flex flex-wrap gap-3 items-center">
                <Input
                  className="flex-1 text-lg font-semibold h-12 min-w-[200px]"
                  placeholder="Draft title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <AiPanel />
                <Button onClick={save} className="gap-2"><Save className="h-4 w-4" /> Save</Button>
                <Button
                  variant="outline"
                  className="gap-2 text-destructive"
                  onClick={() => {
                    if (project && content) {
                      deleteContent(project.id, content.id);
                      setContentId(null);
                      toast.success("Deleted");
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <Editor value={body} onChange={setBody} />
            </>
          ) : (
            <Card className="p-12 text-center">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground/40 mb-3" />
              <p className="text-sm text-muted-foreground">Select or create a draft to start writing.</p>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}