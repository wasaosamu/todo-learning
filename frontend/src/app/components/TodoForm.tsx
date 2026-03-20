type Props = {
  newTitle: string;
  onChangeTitle: (value: string) => void;
  onAdd: () => void;
};

export default function TodoForm({ newTitle, onChangeTitle, onAdd }: Props) {
  return (
    <div className="mb-6 flex gap-2">
      <input
        type="text"
        value={newTitle}
        onChange={(e) => onChangeTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onAdd()}
        placeholder="やること"
        className="flex-1 rounded border border-zinc-300 px-4 py-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
      />
      <button
        type="button"
        onClick={onAdd}
        className="rounded bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700 dark:bg-zinc-600 dark:hover:bg-zinc-500"
      >
        追加
      </button>
    </div>
  );
}
