"use client";

import { useState, useRef } from "react";
import { Project, Todo, Filter } from "@/types";
import TodoItem from "./TodoItem";

type Props = {
  currentProject: Project;
  filteredTodos: Todo[];
  filter: Filter;
  activeCount: number;
  hasCompleted: boolean;
  onAddTodo: (text: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
  onFilterChange: (f: Filter) => void;
  onDeleteProject: (id: string) => void;
};

const FILTERS: { label: string; value: Filter }[] = [
  { label: "すべて", value: "all" },
  { label: "未完了", value: "active" },
  { label: "完了", value: "completed" },
];

export default function MainContent({
  currentProject,
  filteredTodos,
  filter,
  activeCount,
  hasCompleted,
  onAddTodo,
  onToggle,
  onDelete,
  onClearCompleted,
  onFilterChange,
  onDeleteProject,
}: Props) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddTodo(trimmed);
    setText("");
    inputRef.current?.focus();
  };

  const today = new Date().toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  });

  return (
    <main className="flex-1 min-w-0 px-10 py-10 max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-7">
        <span
          className="w-3 h-3 rounded-full shrink-0"
          style={{ background: currentProject.color }}
        />
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {currentProject.name}
        </h1>
        <span className="text-sm text-zinc-400 ml-1">{today}</span>

        {currentProject.id !== "inbox" && (
          <button
            onClick={() => {
              if (confirm(`「${currentProject.name}」を削除しますか？\nタスクもすべて削除されます。`))
                onDeleteProject(currentProject.id);
            }}
            aria-label="プロジェクトを削除"
            className="ml-auto p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6M14 11v6M9 6V4h6v2" />
            </svg>
          </button>
        )}
      </div>

      {/* Add todo */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="新しいタスクを追加..."
          maxLength={200}
          autoComplete="off"
          className="flex-1 h-11 px-4 text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-none focus:border-blue-500 transition-colors"
        />
        <button
          type="submit"
          aria-label="追加"
          className="w-11 h-11 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white flex items-center justify-center transition-all shrink-0"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </form>

      {/* Filters */}
      <div className="flex gap-1.5 mb-4">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filter === value
                ? "bg-blue-600 text-white"
                : "border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:border-blue-400 hover:text-blue-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Todo list */}
      <div className="bg-white dark:bg-zinc-800/60 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden mb-4">
        {filteredTodos.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-14 text-zinc-400">
            <svg className="w-11 h-11 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <line x1="9" y1="12" x2="15" y2="12" />
              <line x1="9" y1="16" x2="13" y2="16" />
            </svg>
            <p className="text-sm">タスクがありません</p>
          </div>
        ) : (
          <ul>
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
        <span>{activeCount} 件残り</span>
        {hasCompleted && (
          <button
            onClick={onClearCompleted}
            className="hover:text-red-500 transition-colors"
          >
            完了済みを削除
          </button>
        )}
      </div>
    </main>
  );
}
