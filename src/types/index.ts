export type Project = {
  id: string;
  name: string;
  color: string;
};

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  projectId: string;
};

export type Filter = "all" | "active" | "completed";
