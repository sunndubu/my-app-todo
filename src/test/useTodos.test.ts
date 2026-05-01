import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useTodos } from "@/hooks/useTodos";

beforeEach(() => {
  localStorage.clear();
});

describe("useTodos", () => {
  describe("初期状態", () => {
    it("デフォルトプロジェクト「インボックス」が存在する", () => {
      const { result } = renderHook(() => useTodos());
      expect(result.current.projects).toHaveLength(1);
      expect(result.current.projects[0].name).toBe("インボックス");
    });

    it("初期タスクは空", () => {
      const { result } = renderHook(() => useTodos());
      expect(result.current.filteredTodos).toHaveLength(0);
    });

    it("currentProject はインボックス", () => {
      const { result } = renderHook(() => useTodos());
      expect(result.current.currentProject.id).toBe("inbox");
    });
  });

  describe("タスク操作", () => {
    it("addTodo でタスクが追加される", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("買い物"); });
      expect(result.current.filteredTodos).toHaveLength(1);
      expect(result.current.filteredTodos[0].text).toBe("買い物");
    });

    it("addTodo で追加したタスクは現在のプロジェクトに紐付く", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("タスク"); });
      expect(result.current.filteredTodos[0].projectId).toBe("inbox");
    });

    it("addTodo で追加したタスクは先頭に来る", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("最初"); });
      act(() => { result.current.addTodo("最後"); });
      expect(result.current.filteredTodos[0].text).toBe("最後");
    });

    it("toggleTodo で完了状態が切り替わる", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("タスク"); });
      const id = result.current.filteredTodos[0].id;
      expect(result.current.filteredTodos[0].completed).toBe(false);
      act(() => { result.current.toggleTodo(id); });
      expect(result.current.filteredTodos[0].completed).toBe(true);
      act(() => { result.current.toggleTodo(id); });
      expect(result.current.filteredTodos[0].completed).toBe(false);
    });

    it("deleteTodo でタスクが削除される", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("削除対象"); });
      const id = result.current.filteredTodos[0].id;
      act(() => { result.current.deleteTodo(id); });
      expect(result.current.filteredTodos).toHaveLength(0);
    });

    it("clearCompleted で完了済みタスクのみ削除される", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("未完了"); });
      act(() => { result.current.addTodo("完了済み"); });
      const id = result.current.filteredTodos[0].id;
      act(() => { result.current.toggleTodo(id); });
      act(() => { result.current.clearCompleted(); });
      expect(result.current.filteredTodos).toHaveLength(1);
      expect(result.current.filteredTodos[0].text).toBe("未完了");
    });
  });

  describe("フィルター", () => {
    it("filter=active のとき未完了のみ表示", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("未完了"); });
      act(() => { result.current.addTodo("完了済み"); });
      const id = result.current.filteredTodos[0].id;
      act(() => { result.current.toggleTodo(id); });
      act(() => { result.current.setFilter("active"); });
      expect(result.current.filteredTodos.every((t) => !t.completed)).toBe(true);
    });

    it("filter=completed のとき完了済みのみ表示", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("未完了"); });
      act(() => { result.current.addTodo("完了済み"); });
      const id = result.current.filteredTodos[0].id;
      act(() => { result.current.toggleTodo(id); });
      act(() => { result.current.setFilter("completed"); });
      expect(result.current.filteredTodos.every((t) => t.completed)).toBe(true);
    });

    it("activeCount は未完了タスク数を返す", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("A"); });
      act(() => { result.current.addTodo("B"); });
      act(() => { result.current.addTodo("C"); });
      const id = result.current.filteredTodos[0].id;
      act(() => { result.current.toggleTodo(id); });
      expect(result.current.activeCount).toBe(2);
    });

    it("hasCompleted は完了済みが存在するとき true", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("タスク"); });
      expect(result.current.hasCompleted).toBe(false);
      const id = result.current.filteredTodos[0].id;
      act(() => { result.current.toggleTodo(id); });
      expect(result.current.hasCompleted).toBe(true);
    });
  });

  describe("プロジェクト操作", () => {
    it("addProject でプロジェクトが追加される", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addProject("仕事"); });
      expect(result.current.projects).toHaveLength(2);
      expect(result.current.projects[1].name).toBe("仕事");
    });

    it("addProject で追加後そのプロジェクトが選択される", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addProject("仕事"); });
      expect(result.current.currentProject.name).toBe("仕事");
    });

    it("deleteProject でプロジェクトとそのタスクが削除される", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addProject("仕事"); });
      act(() => { result.current.addTodo("仕事のタスク"); });
      const workId = result.current.currentProject.id;
      act(() => { result.current.deleteProject(workId); });
      expect(result.current.projects.find((p) => p.id === workId)).toBeUndefined();
      expect(result.current.filteredTodos.find((t) => t.projectId === workId)).toBeUndefined();
    });

    it("deleteProject 後はインボックスに戻る", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addProject("仕事"); });
      const workId = result.current.currentProject.id;
      act(() => { result.current.deleteProject(workId); });
      expect(result.current.currentProject.id).toBe("inbox");
    });

    it("インボックスは削除できない", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.deleteProject("inbox"); });
      expect(result.current.projects).toHaveLength(1);
      expect(result.current.projects[0].id).toBe("inbox");
    });

    it("selectProject でプロジェクトが切り替わりフィルターがリセットされる", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addProject("仕事"); });
      act(() => { result.current.setFilter("completed"); });
      act(() => { result.current.selectProject("inbox"); });
      expect(result.current.currentProject.id).toBe("inbox");
      expect(result.current.filter).toBe("all");
    });

    it("projectBadge はプロジェクトの未完了タスク数を返す", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("A"); });
      act(() => { result.current.addTodo("B"); });
      const id = result.current.filteredTodos[0].id;
      act(() => { result.current.toggleTodo(id); });
      expect(result.current.projectBadge("inbox")).toBe(1);
    });

    it("異なるプロジェクトのタスクはフィルタリングされる", () => {
      const { result } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("インボックスのタスク"); });
      act(() => { result.current.addProject("仕事"); });
      act(() => { result.current.addTodo("仕事のタスク"); });
      expect(result.current.filteredTodos).toHaveLength(1);
      expect(result.current.filteredTodos[0].text).toBe("仕事のタスク");
    });
  });

  describe("localStorage 永続化", () => {
    it("タスクが localStorage に保存され再ロードで復元される", async () => {
      const { result, unmount } = renderHook(() => useTodos());
      act(() => { result.current.addTodo("永続化タスク"); });
      unmount();
      const { result: result2 } = renderHook(() => useTodos());
      await act(async () => {});
      expect(result2.current.filteredTodos.some((t) => t.text === "永続化タスク")).toBe(true);
    });

    it("プロジェクトが localStorage に保存され再ロードで復元される", async () => {
      const { result, unmount } = renderHook(() => useTodos());
      act(() => { result.current.addProject("趣味"); });
      unmount();
      const { result: result2 } = renderHook(() => useTodos());
      await act(async () => {});
      expect(result2.current.projects.some((p) => p.name === "趣味")).toBe(true);
    });
  });
});
