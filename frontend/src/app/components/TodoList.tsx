import { Todo, Filter } from "../types";
import TodoItem from "./TodoItem";

export type TodoListProps = {
  todos: Todo[];
  filter: Filter;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEditTitle: (id: number, newTitle: string) => void;
};

export default function TodoList({ todos, filter, onToggle, onDelete, onEditTitle }: TodoListProps) {
  if (todos.length === 0) {
    const message =
      filter === "all"
        ? "Todo がありません。追加してください。"
        : filter === "active"
          ? "未完了の Todo はありません。"
          : "完了した Todo はありません。";

    return (
      <p className="text-center text-zinc-500 dark:text-zinc-400">{message}</p>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEditTitle={onEditTitle}
        />
      ))}
    </ul>
  );
}
