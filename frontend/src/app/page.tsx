"use client";

import { useState, useEffect, useCallback } from "react";
import { Todo, Filter } from "./types";
import TodoForm from "./components/TodoForm";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 一覧取得（5秒でタイムアウト）
  const fetchTodos = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(`${API_URL}/todos`, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error("取得に失敗しました");
      const data = (await res.json()) as Todo[];
      setTodos(data);
      setError(null);
    } catch (e) {
      clearTimeout(timeoutId);
      if (e instanceof Error) {
        const msg =
          e.name === "AbortError"
            ? "APIに接続できません。バックエンド（npm run start:dev）が起動しているか確認してください"
            : e.message;
        setError(msg);
      } else {
        setError("エラーが発生しました");
      }
      setTodos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 初回表示時：NestJS API から Todo を読み込む
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // 追加
  const handleAdd = async () => {
    if (!newTitle.trim()) return;

    try {
      const res = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle.trim() }),
      });
      if (!res.ok) throw new Error("追加に失敗しました");
      const newTodo = (await res.json()) as Todo;
      setTodos((prev) => [...prev, newTodo]);
      setNewTitle("");
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    }
  };

  // 完了トグル
  const handleToggle = async (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      if (!res.ok) throw new Error("更新に失敗しました");
      const updated = (await res.json()) as Todo;
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    }
  };

  // タイトル編集
  const handleEditTitle = async (id: number, newTitle: string) => {
    if (!newTitle.trim()) return;

    try {
      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle.trim() }),
      });
      if (!res.ok) throw new Error("更新に失敗しました");
      const updated = (await res.json()) as Todo;
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    }
  };

  // 削除
  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("削除に失敗しました");
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    }
  };

  // 完了済みをまとめて削除
  const handleClearCompleted = async () => {
    const completedIds = todos.filter((t) => t.completed).map((t) => t.id);
    if (completedIds.length === 0) return;

    try {
      await Promise.all(
        completedIds.map((id) =>
          fetch(`${API_URL}/todos/${id}`, { method: "DELETE" })
        )
      );
      setTodos((prev) => prev.filter((t) => !t.completed));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;

  // フィルターに応じた表示用の一覧
  const filteredTodos = (() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  })();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <p className="text-zinc-500 dark:text-zinc-400">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
      <main className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          Todo
        </h1>

        {error && (
          <p className="mb-4 text-sm text-red-500 dark:text-red-400">{error}</p>
        )}

        {/* 件数表示 + 完了をクリアボタン */}
        <div className="mb-8 flex items-center gap-3">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {todos.length}件のTodo
            {completedCount > 0 && `（${completedCount}件完了）`}
          </p>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={handleClearCompleted}
              className="text-sm text-zinc-500 underline hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              完了をクリア
            </button>
          )}
        </div>

        <TodoFilter current={filter} onChange={setFilter} />
        <TodoForm
          newTitle={newTitle}
          onChangeTitle={setNewTitle}
          onAdd={handleAdd}
        />
        <TodoList
          todos={filteredTodos}
          filter={filter}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEditTitle={handleEditTitle}
        />
      </main>
    </div>
  );
}
