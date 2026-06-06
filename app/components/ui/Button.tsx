import { type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  href?: string;
  download?: boolean;
  className?: string;
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-accent text-white hover:bg-accent/90 focus-visible:ring-accent",
  outline:
    "border border-zinc-300 text-foreground hover:bg-zinc-100 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:hover:bg-zinc-800",
  ghost:
    "text-muted hover:text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800 focus-visible:ring-zinc-400",
};

export default function Button({
  children,
  variant = "primary",
  href,
  download,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return <button type="button" className={classes}>{children}</button>;
}
