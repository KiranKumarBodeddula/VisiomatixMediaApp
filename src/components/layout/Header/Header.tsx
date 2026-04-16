import { Home, BookOpen, Briefcase, MessageCircle, User } from "lucide-react";
import { motion } from "framer-motion"; // ✅ FIXED
import { useLocation, useNavigate } from "react-router-dom"; // ✅ FIXED

import type { NavigationTab } from "@/types/navigation";
import { NavItem } from "./subcomponents/NavItem";

// ❌ Remove if file not exists
// import "./Header.css";

const tabs: NavigationTab[] = [
  { icon: Home, label: "Home", path: "/app" },
  { icon: BookOpen, label: "Courses", path: "/app/categories" },
  { icon: Briefcase, label: "Career", path: "/app/internships" },
  { icon: MessageCircle, label: "Community", path: "/app/community" },
  { icon: User, label: "Profile", path: "/app/profile" },
];

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/app") {
      return location.pathname === "/app";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 20 }}
      className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t"
    >
      <div className="flex items-center justify-around px-2 py-3">
        {tabs.map((tab) => (
          <NavItem
            key={tab.path}
            icon={tab.icon}
            label={tab.label}
            path={tab.path}
            isActive={isActive(tab.path)}
            onNavigate={navigate}
          />
        ))}
      </div>
    </motion.div>
  );
}