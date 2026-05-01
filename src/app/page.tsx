"use client";

import { useTodos } from "@/hooks/useTodos";
import Sidebar from "@/components/Sidebar";
import MainContent from "@/components/MainContent";

export default function Home() {
  const {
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
  } = useTodos();

  if (!hydrated) return null;

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Sidebar
        projects={projects}
        currentProjectId={currentProjectId}
        projectBadge={projectBadge}
        onSelect={selectProject}
        onAdd={addProject}
      />
      <MainContent
        currentProject={currentProject}
        filteredTodos={filteredTodos}
        filter={filter}
        activeCount={activeCount}
        hasCompleted={hasCompleted}
        onAddTodo={addTodo}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onClearCompleted={clearCompleted}
        onFilterChange={setFilter}
        onDeleteProject={deleteProject}
      />
    </div>
  );
}
