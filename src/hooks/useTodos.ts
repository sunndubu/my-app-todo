"use client";

import { useState, useEffect } from "react";
import { Project, Todo, Filter } from "@/types";

const TODOS_KEY = "todo-app-items";
const PROJECTS_KEY = "todo-app-projects";

let _counter = 0;
const uniqueId = () => `${Date.now()}-${++_counter}`;

const PROJECT_COLORS = [
  "#007aff", "#34c759", "#ff9500", "#ff2d55",
  "#af52de", "#00c7be", "#ff6b35", "#5856d6",
];

const DEFAULT_PROJECT: Project = {
  id: "inbox",
  name: "インボックス",
  color: "#007aff",
};

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useTodos() {
  const [projects, setProjects] = useState<Project[]>([DEFAULT_PROJECT]);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState(DEFAULT_PROJECT.id);
  const [filter, setFilter] = useState<Filter>("all");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedProjects = loadFromStorage<Project[]>(PROJECTS_KEY, [DEFAULT_PROJECT]);
    const savedTodos = loadFromStorage<Todo[]>(TODOS_KEY, []);
    setProjects(savedProjects.length ? savedProjects : [DEFAULT_PROJECT]);
    setTodos(savedTodos);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  }, [projects, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  }, [todos, hydrated]);

  const addProject = (name: string) => {
    const color = PROJECT_COLORS[projects.length % PROJECT_COLORS.length];
    const project: Project = { id: uniqueId(), name, color };
    setProjects((prev) => [...prev, project]);
    setCurrentProjectId(project.id);
    setFilter("all");
  };

  const deleteProject = (id: string) => {
    if (id === DEFAULT_PROJECT.id) return;
    setTodos((prev) => prev.filter((t) => t.projectId !== id));
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setCurrentProjectId(DEFAULT_PROJECT.id);
  };

  const addTodo = (text: string) => {
    const todo: Todo = {
      id: uniqueId(),
      text,
      completed: false,
      projectId: currentProjectId,
    };
    setTodos((prev) => [todo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) =>
      prev.filter((t) => !(t.completed && t.projectId === currentProjectId))
    );
  };

  const selectProject = (id: string) => {
    setCurrentProjectId(id);
    setFilter("all");
  };

  const projectTodos = todos.filter((t) => t.projectId === currentProjectId);
  const filteredTodos =
    filter === "active"
      ? projectTodos.filter((t) => !t.completed)
      : filter === "completed"
      ? projectTodos.filter((t) => t.completed)
      : projectTodos;

  const activeCount = projectTodos.filter((t) => !t.completed).length;
  const hasCompleted = projectTodos.some((t) => t.completed);

  const currentProject =
    projects.find((p) => p.id === currentProjectId) ?? projects[0];

  const projectBadge = (projectId: string) =>
    todos.filter((t) => t.projectId === projectId && !t.completed).length;

  return {
    projects,
    filteredTodos,
    currentProject,
    currentProjectId,
    filter,
    activeCount,
    hasCompleted,
    hydrated,
    projectBadge,
    addProject,
    deleteProject,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    selectProject,
    setFilter,
  };
}
