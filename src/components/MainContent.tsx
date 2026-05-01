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
  { label: "完了済み", value: "completed" },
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
    year: "numeric", month: "long", day: "numeric", weekday: "short",
  });

  return (
    <main className="flex-1 min-w-0 flex flex-col h-screen overflow-y-auto bg-zinc-50 dark:bg-zinc-950">
      {/* ヘッダー */}
      <div className="px-8 pt-8 pb-6 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-3.5 h-3.5 rounded-full shrink-0 mt-0.5"
              style={{ background: currentProject.color }}
            />
            <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {currentProject.name}
            </h1>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-zinc-400">{today}</span>
            {currentProject.id !== "inbox" && (
              <button
                onClick={() => {
                  if (confirm(`「${currentProject.name}」を削除しますか？\nこのプロジェクトのタスクもすべて削除されます。`))
                    onDeleteProject(currentProject.id);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-500 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14H6L5 6" />
                  <path d="M10 11v6M14 11v6M9 6V4h6v2" />
                </svg>
                削除
              </button>
            )}
          </div>
        </div>

        {/* タスク追加フォーム */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="新しいタスクを入力してください..."
            maxLength={200}
            autoComplete="off"
            className="flex-1 h-10 px-4 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-zinc-700 transition-all"
          />
          <button
            type="submit"
            className="flex items-center gap-1.5 h-10 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 active:scale-95 text-white text-sm font-medium transition-all shrink-0"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            タスクを追加
          </button>
        </form>
      </div>

      {/* フィルター */}
      <div className="px-8 py-3 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="flex items-center gap-1">
          {FILTERS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => onFilterChange(value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                filter === value
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-xs text-zinc-400 shrink-0">
          {activeCount > 0 ? `残り ${activeCount} 件` : "すべて完了"}
        </span>
      </div>

      {/* タスクリスト */}
      <div className="flex-1 px-8 py-5">
        <div className="bg-white dark:bg-zinc-800/60 rounded-xl border border-zinc-200 dark:border-zinc-700/50 overflow-hidden">
          {filteredTodos.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-zinc-400">
              <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center">
                <svg className="w-6 h-6 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <p className="text-sm">タスクがありません</p>
              {filter !== "all" && (
                <button
                  onClick={() => onFilterChange("all")}
                  className="text-xs text-blue-500 hover:text-blue-400 underline underline-offset-2"
                >
                  すべて表示
                </button>
              )}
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

        {/* 完了済みを削除 */}
        {hasCompleted && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={onClearCompleted}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-red-200 dark:hover:border-red-800 transition-all"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v6M14 11v6M9 6V4h6v2" />
              </svg>
              完了済みをまとめて削除
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
