import { type ReactNode } from "react";

interface SkillBadgeProps {
  name: string;
  icon?: ReactNode;
}

export default function SkillBadge({ name, icon }: SkillBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3.5 py-1.5 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
      {icon && <span className="shrink-0">{icon}</span>}
      {name}
    </span>
  );
}
