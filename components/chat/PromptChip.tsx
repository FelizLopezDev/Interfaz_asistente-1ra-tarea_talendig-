"use client";

interface PromptChipProps {
  command: string;
  label: string;
  onSelect: (prompt: string) => void;
}

export function PromptChip({ command, label, onSelect }: PromptChipProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(`${command} `)}
      className="inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-zinc-900/70 px-2.5 py-1 text-xs transition-colors hover:border-orange-500/60 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
    >
      <span className="font-mono text-orange-500">{command}</span>
      <span className="text-zinc-300">{label}</span>
    </button>
  );
}

export default PromptChip;
