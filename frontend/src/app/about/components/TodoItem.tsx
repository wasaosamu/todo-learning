// ★ 型の定義（このファイルでも使うし、外からも使えるように export する）
export type Todo = {
  text: string;
  done: boolean;
};

// ★ TodoItem コンポーネント（about/page.tsx から引っ越してきた）
// 中身は1文字も変わっていない！
export default function TodoItem({ todo, onToggle, onDelete }: {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded bg-white p-3 shadow">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={onToggle}
          className="h-5 w-5"
        />
        <span className={todo.done
          ? "text-zinc-400 line-through"
          : "text-zinc-800"
        }>
          {todo.text}
        </span>
      </div>
      <button
        onClick={onDelete}
        className="text-sm text-red-500 hover:text-red-700"
      >
        削除
      </button>
    </div>
  );
}
