import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import type { CourseCategory } from "../../../../types/home";
import "./ServicesSection.css";

interface ServicesSectionProps {
  categories: CourseCategory[];
  onViewAll: () => void;
  onSelectCategory: () => void;
}

export function ServicesSection({
  categories,
  onViewAll,
  onSelectCategory,
}: ServicesSectionProps) {
  return (
    <div className="px-6 mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Categories</h2>
        <button onClick={onViewAll} className="text-primary text-sm flex items-center gap-1">
          View All
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={onSelectCategory}
              className="bg-card rounded-2xl p-4 shadow-sm border border-border/50 hover:shadow-md transition-all"
            >
              <div
                className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-3 mx-auto`}
              >
                <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <p className="text-foreground text-xs font-medium text-center mb-1">
                {category.name}
              </p>
              <p className="text-muted-foreground text-[10px] text-center">
                {category.courses} courses
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
