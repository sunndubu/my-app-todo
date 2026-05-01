import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Sidebar from "@/components/Sidebar";
import { Project } from "@/types";

const projects: Project[] = [
  { id: "inbox", name: "インボックス", color: "#007aff" },
  { id: "work",  name: "仕事",         color: "#34c759" },
];

const defaultProps = {
  projects,
  currentProjectId: "inbox",
  projectBadge: (_id: string) => 0,
  onSelect: vi.fn(),
  onAdd: vi.fn(),
};

describe("Sidebar", () => {
  it("プロジェクト一覧が表示される", () => {
    render(<Sidebar {...defaultProps} />);
    expect(screen.getByText("インボックス")).toBeInTheDocument();
    expect(screen.getByText("仕事")).toBeInTheDocument();
  });

  it("アクティブなプロジェクトのボタンには active スタイルが付く", () => {
    render(<Sidebar {...defaultProps} />);
    const inboxBtn = screen.getByRole("button", { name: /インボックス/ });
    expect(inboxBtn).toHaveClass("bg-white/15");
    const workBtn = screen.getByRole("button", { name: /仕事/ });
    expect(workBtn).not.toHaveClass("bg-white/15");
  });

  it("バッジ数が 0 より大きいとき件数が表示される", () => {
    render(<Sidebar {...defaultProps} projectBadge={(_id) => 3} />);
    expect(screen.getAllByText("3")).toHaveLength(projects.length);
  });

  it("バッジ数が 0 のとき件数は表示されない", () => {
    render(<Sidebar {...defaultProps} projectBadge={(_id) => 0} />);
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("プロジェクトをクリックすると onSelect が呼ばれる", async () => {
    const onSelect = vi.fn();
    render(<Sidebar {...defaultProps} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: /仕事/ }));
    expect(onSelect).toHaveBeenCalledWith("work");
  });

  it("「新しいプロジェクト」ボタンを押すと入力欄が表示される", async () => {
    render(<Sidebar {...defaultProps} />);
    await userEvent.click(screen.getByRole("button", { name: /新しいプロジェクト/ }));
    expect(screen.getByPlaceholderText("プロジェクト名")).toBeInTheDocument();
  });

  it("プロジェクト名を入力して送信すると onAdd が呼ばれる", async () => {
    const onAdd = vi.fn();
    render(<Sidebar {...defaultProps} onAdd={onAdd} />);
    await userEvent.click(screen.getByRole("button", { name: /新しいプロジェクト/ }));
    await userEvent.type(screen.getByPlaceholderText("プロジェクト名"), "趣味");
    await userEvent.click(screen.getByRole("button", { name: "追加" }));
    expect(onAdd).toHaveBeenCalledWith("趣味");
  });

  it("空のまま送信しても onAdd が呼ばれない", async () => {
    const onAdd = vi.fn();
    render(<Sidebar {...defaultProps} onAdd={onAdd} />);
    await userEvent.click(screen.getByRole("button", { name: /新しいプロジェクト/ }));
    await userEvent.click(screen.getByRole("button", { name: "追加" }));
    expect(onAdd).not.toHaveBeenCalled();
  });

  it("✕ を押すと入力欄が閉じる", async () => {
    render(<Sidebar {...defaultProps} />);
    await userEvent.click(screen.getByRole("button", { name: /新しいプロジェクト/ }));
    expect(screen.getByPlaceholderText("プロジェクト名")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "✕" }));
    expect(screen.queryByPlaceholderText("プロジェクト名")).not.toBeInTheDocument();
  });
});
