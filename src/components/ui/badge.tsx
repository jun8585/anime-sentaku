interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "sakura";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  const variants = {
    default: "bg-surface-800 text-surface-200",
    primary: "bg-primary-900/50 text-primary-300 border border-primary-700/30",
    sakura: "bg-sakura-700/20 text-sakura-300 border border-sakura-700/30",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
