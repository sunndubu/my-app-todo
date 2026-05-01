"use client";

import { useState, useRef, useEffect } from "react";
import { Project } from "@/types";

type Props = {
  projects: Project[];
  currentProjectId: string;
  projectBadge: (id: string) => number;
  onSelect: (id: string) => void;
  onAdd: (name: string) => void;
};

export default function Sidebar({
  projects,
  currentProjectId,
  projectBadge,
  onSelect,
  onAdd,
}: Props) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (adding) inputRef.current?.focus();
  }, [adding]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setName("");
    setAdding(false);
  };

  return (
    <aside className="w-56 shrink-0 bg-zinc-900 text-zinc-100 flex flex-col h-screen sticky top-0 overflow-y-auto">
      {/* App header */}
      <div className="flex items-center gap-2.5 px-4 pt-6 pb-4">
        <svg className="w-5 h-5 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
        <span className="text-base font-bold tracking-tight">Todo</span>
      </div>

      {/* Project list */}
      <nav className="flex-1 px-2">
        <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-zinc-500 px-2 mb-1.5">
          プロジェクト
        </p>
        <ul className="space-y-0.5">
          {projects.map((project) => {
            const count = projectBadge(project.id);
            const active = project.id === currentProjectId;
            return (
              <li key={project.id}>
                <button
                  onClick={() => onSelect(project.id)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                    active
                      ? "bg-white/15 font-medium"
                      : "text-zinc-300 hover:bg-white/8"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: project.color }}
                  />
                  <span className="flex-1 text-left truncate">{project.name}</span>
                  {count > 0 && (
                    <span className="text-xs text-zinc-500 tabular-nums">{count}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Add project */}
      <div className="px-2 pb-6 pt-2">
        {adding ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-2 px-1">
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="プロジェクト名"
              maxLength={40}
              className="w-full px-2.5 py-1.5 text-sm rounded-lg bg-white/10 border border-white/15 text-zinc-100 placeholder-zinc-500 outline-none focus:border-blue-500"
            />
            <div className="flex gap-1.5">
              <button
                type="submit"
                className="flex-1 py-1.5 text-xs font-medium bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                追加
              </button>
              <button
                type="button"
                onClick={() => { setAdding(false); setName(""); }}
                className="px-2.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                ✕
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="w-full flex items-center gap-2 px-2.5 py-2 text-sm text-zinc-500 hover:text-zinc-300 hover:bg-white/8 rounded-lg transition-colors"
          >
            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            新しいプロジェクト
          </button>
        )}
      </div>
    </aside>
  );
}
