import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Content = {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
};

export type Project = {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  contents: Content[];
};

export type User = { email: string } | null;

type State = {
  user: User;
  projects: Project[];
  login: (email: string) => void;
  logout: () => void;
  addProject: (name: string, description?: string) => Project;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addContent: (projectId: string, title: string) => Content | undefined;
  updateContent: (projectId: string, contentId: string, patch: Partial<Content>) => void;
  deleteContent: (projectId: string, contentId: string) => void;
};

const Ctx = createContext<State | null>(null);

const seed: Project[] = [
  {
    id: "p1",
    name: "Launch Campaign",
    description: "Q3 product launch content",
    createdAt: Date.now() - 86400000 * 5,
    contents: [
      { id: "c1", title: "Announcement Post", body: "<p>Big news coming soon...</p>", updatedAt: Date.now() - 3600_000 },
      { id: "c2", title: "Twitter Thread", body: "<p>1/ Here's why this matters.</p>", updatedAt: Date.now() - 7200_000 },
    ],
  },
  {
    id: "p2",
    name: "Blog Series",
    description: "Weekly thought leadership",
    createdAt: Date.now() - 86400000 * 12,
    contents: [
      { id: "c3", title: "The Future of AI Writing", body: "<p>AI is transforming...</p>", updatedAt: Date.now() - 86400_000 },
    ],
  },
];

const uid = () => Math.random().toString(36).slice(2, 10);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [projects, setProjects] = useState<Project[]>(seed);

  useEffect(() => {
    try {
      const u = localStorage.getItem("cc_user");
      const p = localStorage.getItem("cc_projects");
      if (u) setUser(JSON.parse(u));
      if (p) setProjects(JSON.parse(p));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("cc_user", JSON.stringify(user));
  }, [user]);
  useEffect(() => {
    localStorage.setItem("cc_projects", JSON.stringify(projects));
  }, [projects]);

  const value: State = {
    user,
    projects,
    login: (email) => setUser({ email }),
    logout: () => setUser(null),
    addProject: (name, description) => {
      const proj: Project = { id: uid(), name, description, createdAt: Date.now(), contents: [] };
      setProjects((p) => [proj, ...p]);
      return proj;
    },
    updateProject: (id, patch) =>
      setProjects((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    deleteProject: (id) => setProjects((p) => p.filter((x) => x.id !== id)),
    addContent: (projectId, title) => {
      const c: Content = { id: uid(), title, body: "", updatedAt: Date.now() };
      setProjects((p) =>
        p.map((x) => (x.id === projectId ? { ...x, contents: [c, ...x.contents] } : x)),
      );
      return c;
    },
    updateContent: (projectId, contentId, patch) =>
      setProjects((p) =>
        p.map((x) =>
          x.id === projectId
            ? {
                ...x,
                contents: x.contents.map((c) =>
                  c.id === contentId ? { ...c, ...patch, updatedAt: Date.now() } : c,
                ),
              }
            : x,
        ),
      ),
    deleteContent: (projectId, contentId) =>
      setProjects((p) =>
        p.map((x) =>
          x.id === projectId ? { ...x, contents: x.contents.filter((c) => c.id !== contentId) } : x,
        ),
      ),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used within StoreProvider");
  return v;
}