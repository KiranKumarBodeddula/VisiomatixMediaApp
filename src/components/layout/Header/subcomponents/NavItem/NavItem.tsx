import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import "./NavItem.css";

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  path: string;
  isActive: boolean;
  onNavigate: (path: string) => void;
}

export function NavItem({ icon: Icon, label, path, isActive, onNavigate }: NavItemProps) {
  return (
    <button onClick={() => onNavigate(path)} className="flex flex-col items-center gap-1 px-4 py-2 relative">
      {isActive && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 bg-primary/10 rounded-xl"
          transition={{ type: "spring", damping: 20 }}
        />
      )}
      <Icon
        className={`w-5 h-5 relative z-10 transition-colors ${
          isActive ? "text-primary" : "text-muted-foreground"
        }`}
      />
      <span
        className={`text-[10px] relative z-10 transition-colors ${
          isActive ? "text-primary font-medium" : "text-muted-foreground"
        }`}
      >
        {label}
      </span>
    </button>
  );
}
