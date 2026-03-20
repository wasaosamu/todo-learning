import { Filter } from "../types";

type Props = {
  current: Filter;
  onChange: (filter: Filter) => void;
};

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "active", label: "未完了" },
  { value: "completed", label: "完了" },
];

export default function TodoFilter({ current, onChange }: Props) {
  return (
    <div className="mb-4 flex gap-2">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={
            current === option.value
              ? "rounded bg-zinc-800 px-3 py-1 text-sm text-white dark:bg-zinc-600"
              : "rounded border border-zinc-300 px-3 py-1 text-sm text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
