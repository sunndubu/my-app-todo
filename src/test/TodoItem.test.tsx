import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoItem from "@/components/TodoItem";
import { Todo } from "@/types";

const baseTodo: Todo = {
  id: "1",
  text: "買い物に行く",
  completed: false,
  projectId: "inbox",
};

describe("TodoItem", () => {
  it("テキストが表示される", () => {
    render(<TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("買い物に行く")).toBeInTheDocument();
  });

  it("未完了のとき打ち消し線がない", () => {
    render(<TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const text = screen.getByText("買い物に行く");
    expect(text).not.toHaveClass("line-through");
  });

  it("完了のとき打ち消し線が表示される", () => {
    const completed = { ...baseTodo, completed: true };
    render(<TodoItem todo={completed} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const text = screen.getByText("買い物に行く");
    expect(text).toHaveClass("line-through");
  });

  it("チェックボタンを押すと onToggle が呼ばれる", async () => {
    const onToggle = vi.fn();
    render(<TodoItem todo={baseTodo} onToggle={onToggle} onDelete={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: "完了にする" }));
    expect(onToggle).toHaveBeenCalledWith("1");
  });

  it("完了済みのチェックボタンを押すと onToggle が呼ばれる", async () => {
    const onToggle = vi.fn();
    const completed = { ...baseTodo, completed: true };
    render(<TodoItem todo={completed} onToggle={onToggle} onDelete={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: "未完了にする" }));
    expect(onToggle).toHaveBeenCalledWith("1");
  });

  it("削除ボタンを押すと onDelete が呼ばれる", async () => {
    const onDelete = vi.fn();
    render(<TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={onDelete} />);
    await userEvent.click(screen.getByRole("button", { name: "削除" }));
    expect(onDelete).toHaveBeenCalledWith("1");
  });
});
