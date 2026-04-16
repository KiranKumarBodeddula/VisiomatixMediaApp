import { Sparkles } from "lucide-react";
import { motion } from "motion/react";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <div className="px-6 -mt-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-5 shadow-xl"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-white" />
              <span className="text-white/90 text-xs font-medium">LIMITED OFFER</span>
            </div>
            <h3 className="text-white font-semibold text-lg mb-1">Get 50% Off Premium</h3>
            <p className="text-white/90 text-sm mb-3">Unlock all courses for 3 months</p>
            <button className="bg-white text-orange-600 px-5 py-2 rounded-xl text-sm font-medium shadow-lg">
              Claim Now
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
