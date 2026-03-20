"use client";

import { useState } from "react";
import { Todo } from "../types";

type Props = {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEditTitle: (id: number, newTitle: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEditTitle }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);

  const handleSave = () => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== todo.title) {
      onEditTitle(todo.id, trimmed);
    } else {
      setEditValue(todo.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditValue(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <li className="flex items-center gap-3 rounded border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-800">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-4 w-4 shrink-0"
      />
      {isEditing ? (
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
        />
      ) : (
        <span
          onClick={() => {
            if (!todo.completed) {
              setIsEditing(true);
              setEditValue(todo.title);
            }
          }}
          className={
            todo.completed
              ? "flex-1 cursor-default text-zinc-500 line-through dark:text-zinc-400"
              : "flex-1 cursor-pointer text-zinc-800 hover:underline dark:text-zinc-100"
          }
        >
          {todo.title}
        </span>
      )}
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="text-sm text-red-600 hover:underline dark:text-red-400"
      >
        削除
      </button>
    </li>
  );
}
