"use client";

import { Todo } from "@/types";

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className="group flex items-center gap-3 px-4 py-3 border-b border-zinc-100 dark:border-zinc-700/60 last:border-0 hover:bg-zinc-50 dark:hover:bg-zinc-700/30 transition-colors">
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
        className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${
          todo.completed
            ? "bg-emerald-500 border-emerald-500"
            : "border-zinc-300 dark:border-zinc-500 hover:border-emerald-400"
        }`}
      >
        {todo.completed && (
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="2 6 5 9 10 3" />
          </svg>
        )}
      </button>

      <span className={`flex-1 text-sm leading-relaxed break-words min-w-0 ${
        todo.completed
          ? "line-through text-zinc-400 dark:text-zinc-500"
          : "text-zinc-700 dark:text-zinc-200"
      }`}>
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        aria-label="削除"
        className="shrink-0 flex items-center gap-1 px-2 py-1 rounded-md text-xs text-zinc-400 opacity-0 group-hover:opacity-100 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-all"
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14H6L5 6" />
          <path d="M10 11v6M14 11v6M9 6V4h6v2" />
        </svg>
        削除
      </button>
    </li>
  );
}
