// ========================================
// "use client" → これがないとuseState, useEffectが使えない
// Next.jsに「このファイルはブラウザで動かすよ」と伝える宣言
// ========================================
"use client";

// ========================================
// import = 他のファイルから部品を持ってくる
// ========================================
import { useState, useEffect } from "react"; // React の機能を持ってくる
import Link from "next/link";                 // ページ遷移用のリンク部品
import TodoItem from "./components/TodoItem";       // 自作の TodoItem 部品
import { type Todo } from "./components/TodoItem";  // Todo の型定義

// ========================================
// メインのコンポーネント（この関数の return が画面に表示される）
// ========================================
export default function AboutPage() {

  // ========================================
  // 【データ管理】useState × 3
  // この3つが、このアプリの「全データ」
  // ========================================
  const [todos, setTodos] = useState<Todo[]>([]);
  //     ↑ Todoリスト本体    ↑ リストを更新する関数    ↑ 初期値は空っぽの配列

  const [text, setText] = useState("");
  //     ↑ 入力欄の文字      ↑ 文字を更新する関数  ↑ 初期値は空文字

  const [filter, setFilter] = useState<"all" | "active" | "done">("all");
  //     ↑ 今のフィルター    ↑ フィルターを変える    ↑ 初期値は"all"（全部表示）

  // ========================================
  // 【自動処理】useEffect × 3
  // ページ読み込み時・データ変更時に自動で動く処理
  // ========================================

  // 自動処理1：ページを開いた時に、保存データを読み込む
  useEffect(() => {
    const saved = localStorage.getItem("my-todos-v2"); // ブラウザの保存領域から取得
    if (saved) {                                        // データがあれば
      setTodos(JSON.parse(saved));                      // 文字列→配列に変換してセット
    }
  }, []);  // [] = 最初の1回だけ実行

  // 自動処理2：todosが変わるたびに、ブラウザに保存する
  useEffect(() => {
    localStorage.setItem("my-todos-v2", JSON.stringify(todos)); // 配列→文字列に変換して保存
  }, [todos]);  // [todos] = todosが変わるたびに実行

  // 自動処理3：todosが変わるたびに、ブラウザのタブタイトルを更新
  useEffect(() => {
    const doneCount = todos.filter((t) => t.done).length; // 完了済みの数を数える
    document.title = `Todo（${doneCount}/${todos.length}件完了）`;
  }, [todos]);

  // ========================================
  // 【操作】ボタンを押した時に呼ばれる関数たち
  // ========================================

  // 「追加」ボタン → 入力欄の文字をTodoリストに追加する
  const handleAdd = () => {
    if (text === "") return;                              // 空欄なら何もしない
    setTodos([...todos, { text: text, done: false }]);    // 今のリスト + 新しいTodo
    setText("");                                           // 入力欄をクリア
  };

  // 「チェックボックス」→ 完了/未完了を切り替える
  const handleToggle = (index: number) => {
    const newTodos = todos.map((todo, i) =>
      // 押された番号のTodoだけ done を反転する。それ以外はそのまま
      i === index ? { ...todo, done: !todo.done } : todo
    );
    setTodos(newTodos);
  };

  // 「削除」ボタン → 指定番号のTodoをリストから消す
  const handleDelete = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index)); // index以外を残す
  };

  // ========================================
  // 【表示用データ】フィルターで絞り込んだTodoリスト
  // ========================================
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;  // 未完了だけ残す
    if (filter === "done") return todo.done;      // 完了だけ残す
    return true;                                   // "all" → 全部残す
  });

  // ========================================
  // 【画面表示】ここから下が実際に画面に出る部分
  // ========================================
  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
      <main className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          ミニ Todo（自分で作った！）
        </h1>

        {/* フィルターボタン3つ（すべて / 未完了 / 完了済み） */}
        <div className="mb-4 flex gap-2">
          {(["all", "active", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)} // ← 押したらフィルターが切り替わる
              className={`rounded px-4 py-1 text-sm ${
                filter === f
                  ? "bg-blue-500 text-white"   // 選択中 → 青
                  : "bg-zinc-200 text-zinc-600" // 非選択 → グレー
              }`}
            >
              {f === "all" ? "すべて" : f === "active" ? "未完了" : "完了済み"}
            </button>
          ))}
        </div>

        {/* 入力欄 + 追加ボタン */}
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            value={text}                             // ← text の値を表示
            onChange={(e) => setText(e.target.value)} // ← 文字を打つたびに text を更新
            placeholder="やることを入力"
            className="flex-1 rounded border border-zinc-300 px-4 py-2 text-zinc-800"
          />
          <button
            onClick={handleAdd} // ← 押したら handleAdd が動く
            className="rounded bg-blue-500 px-6 py-2 text-white hover:bg-blue-600"
          >
            追加
          </button>
        </div>

        {/* Todoリスト：filteredTodos を1個ずつ TodoItem として表示 */}
        <div className="flex flex-col gap-2">
          {filteredTodos.map((todo, index) => (
            <TodoItem
              key={index}
              todo={todo}                              // ← Todoデータを渡す（Props）
              onToggle={() => handleToggle(index)}     // ← チェック時に呼ぶ関数を渡す
              onDelete={() => handleDelete(index)}     // ← 削除時に呼ぶ関数を渡す
            />
          ))}
        </div>

        {/* Todoが0件の時だけ表示されるメッセージ */}
        {todos.length === 0 && (
          <p className="mt-4 text-center text-zinc-400">
            まだTodoがありません。上から追加してみよう！
          </p>
        )}

        {/* 合計件数 */}
        <p className="mt-4 text-sm text-zinc-400">
          合計：{todos.length}件
        </p>

        {/* 別ページへのリンク */}
        <div className="mt-8">
          <Link
            href="/"
            className="text-sm text-zinc-500 underline hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            ← Todo 一覧に戻る
          </Link>
        </div>
      </main>
    </div>
  );
}
