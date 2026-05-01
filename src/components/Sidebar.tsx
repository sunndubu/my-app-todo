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

export default function Sidebar({ projects, currentProjectId, projectBadge, onSelect, onAdd }: Props) {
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
    <aside className="w-52 shrink-0 bg-zinc-900 text-zinc-100 flex flex-col h-screen sticky top-0 select-none">
      {/* ロゴ */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-zinc-800">
        <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
        </div>
        <span className="font-bold text-base tracking-tight">My Todo</span>
      </div>

      {/* プロジェクト一覧 */}
      <div className="flex-1 overflow-y-auto px-2 py-3">
        <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-zinc-500 px-2 mb-2">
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
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                    active
                      ? "bg-blue-600/20 text-blue-400 font-medium"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: project.color }}
                  />
                  <span className="flex-1 text-left truncate">{project.name}</span>
                  {count > 0 && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full tabular-nums ${
                      active ? "bg-blue-600/30 text-blue-300" : "bg-zinc-700 text-zinc-400"
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* プロジェクト追加 */}
      <div className="px-2 pb-4 pt-2 border-t border-zinc-800">
        {adding ? (
          <form onSubmit={handleSubmit} className="space-y-2 px-1 pt-2">
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="プロジェクト名"
              maxLength={40}
              className="w-full px-3 py-1.5 text-sm rounded-lg bg-zinc-800 border border-zinc-600 text-zinc-100 placeholder-zinc-500 outline-none focus:border-blue-500 transition-colors"
            />
            <div className="flex gap-1.5">
              <button
                type="submit"
                className="flex-1 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                追加する
              </button>
              <button
                type="button"
                onClick={() => { setAdding(false); setName(""); }}
                className="px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
              >
                キャンセル
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-all"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>プロジェクトを追加</span>
          </button>
        )}
      </div>
    </aside>
  );
}
