"use client";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function NotesInput({ value, onChange }: Props) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Escribe una nota opcional..."
      className="soft-card w-full min-h-28 p-3 text-sm outline-none"
    />
  );
}
