import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MainContent from "@/components/MainContent";
import { Project, Todo } from "@/types";

const inboxProject: Project = { id: "inbox", name: "インボックス", color: "#007aff" };
const customProject: Project = { id: "work",  name: "仕事",         color: "#34c759" };

const todos: Todo[] = [
  { id: "1", text: "資料を作る", completed: false, projectId: "work" },
  { id: "2", text: "メールを送る", completed: true,  projectId: "work" },
];

const defaultProps = {
  currentProject: customProject,
  filteredTodos: todos,
  filter: "all" as const,
  activeCount: 1,
  hasCompleted: true,
  onAddTodo: vi.fn(),
  onToggle: vi.fn(),
  onDelete: vi.fn(),
  onClearCompleted: vi.fn(),
  onFilterChange: vi.fn(),
  onDeleteProject: vi.fn(),
};

describe("MainContent", () => {
  it("プロジェクト名が見出しに表示される", () => {
    render(<MainContent {...defaultProps} />);
    expect(screen.getByRole("heading", { name: "仕事" })).toBeInTheDocument();
  });

  it("今日の日付が表示される", () => {
    render(<MainContent {...defaultProps} />);
    const today = new Date().toLocaleDateString("ja-JP", {
      year: "numeric", month: "long", day: "numeric", weekday: "short",
    });
    expect(screen.getByText(today)).toBeInTheDocument();
  });

  it("タスク一覧が表示される", () => {
    render(<MainContent {...defaultProps} />);
    expect(screen.getByText("資料を作る")).toBeInTheDocument();
    expect(screen.getByText("メールを送る")).toBeInTheDocument();
  });

  it("タスクが空のとき空状態が表示される", () => {
    render(<MainContent {...defaultProps} filteredTodos={[]} />);
    expect(screen.getByText("タスクがありません")).toBeInTheDocument();
  });

  it("残り件数が表示される", () => {
    render(<MainContent {...defaultProps} />);
    expect(screen.getByText("1 件残り")).toBeInTheDocument();
  });

  it("完了済みがあるとき「完了済みを削除」ボタンが表示される", () => {
    render(<MainContent {...defaultProps} />);
    expect(screen.getByRole("button", { name: "完了済みを削除" })).toBeInTheDocument();
  });

  it("完了済みがないとき「完了済みを削除」ボタンが非表示", () => {
    render(<MainContent {...defaultProps} hasCompleted={false} />);
    expect(screen.queryByRole("button", { name: "完了済みを削除" })).not.toBeInTheDocument();
  });

  it("フォーム送信で onAddTodo が呼ばれる", async () => {
    const onAddTodo = vi.fn();
    render(<MainContent {...defaultProps} onAddTodo={onAddTodo} />);
    await userEvent.type(screen.getByPlaceholderText("新しいタスクを追加..."), "新タスク");
    await userEvent.click(screen.getByRole("button", { name: "追加" }));
    expect(onAddTodo).toHaveBeenCalledWith("新タスク");
  });

  it("空のまま送信しても onAddTodo が呼ばれない", async () => {
    const onAddTodo = vi.fn();
    render(<MainContent {...defaultProps} onAddTodo={onAddTodo} />);
    await userEvent.click(screen.getByRole("button", { name: "追加" }));
    expect(onAddTodo).not.toHaveBeenCalled();
  });

  it("フィルターボタンをクリックすると onFilterChange が呼ばれる", async () => {
    const onFilterChange = vi.fn();
    render(<MainContent {...defaultProps} onFilterChange={onFilterChange} />);
    await userEvent.click(screen.getByRole("button", { name: "未完了" }));
    expect(onFilterChange).toHaveBeenCalledWith("active");
    await userEvent.click(screen.getByRole("button", { name: "完了" }));
    expect(onFilterChange).toHaveBeenCalledWith("completed");
    await userEvent.click(screen.getByRole("button", { name: "すべて" }));
    expect(onFilterChange).toHaveBeenCalledWith("all");
  });

  it("インボックス以外のプロジェクトではプロジェクト削除ボタンが表示される", () => {
    render(<MainContent {...defaultProps} currentProject={customProject} />);
    expect(screen.getByRole("button", { name: "プロジェクトを削除" })).toBeInTheDocument();
  });

  it("インボックスではプロジェクト削除ボタンが表示されない", () => {
    render(<MainContent {...defaultProps} currentProject={inboxProject} />);
    expect(screen.queryByRole("button", { name: "プロジェクトを削除" })).not.toBeInTheDocument();
  });

  it("プロジェクト削除ボタンを押して confirm 承認すると onDeleteProject が呼ばれる", async () => {
    const onDeleteProject = vi.fn();
    vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<MainContent {...defaultProps} onDeleteProject={onDeleteProject} />);
    await userEvent.click(screen.getByRole("button", { name: "プロジェクトを削除" }));
    expect(onDeleteProject).toHaveBeenCalledWith("work");
    vi.restoreAllMocks();
  });

  it("プロジェクト削除ボタンを押して confirm キャンセルすると onDeleteProject が呼ばれない", async () => {
    const onDeleteProject = vi.fn();
    vi.spyOn(window, "confirm").mockReturnValue(false);
    render(<MainContent {...defaultProps} onDeleteProject={onDeleteProject} />);
    await userEvent.click(screen.getByRole("button", { name: "プロジェクトを削除" }));
    expect(onDeleteProject).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });

  it("「完了済みを削除」ボタンで onClearCompleted が呼ばれる", async () => {
    const onClearCompleted = vi.fn();
    render(<MainContent {...defaultProps} onClearCompleted={onClearCompleted} />);
    await userEvent.click(screen.getByRole("button", { name: "完了済みを削除" }));
    expect(onClearCompleted).toHaveBeenCalled();
  });
});
