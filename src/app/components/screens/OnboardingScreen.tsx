import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Briefcase, TrendingUp, ChevronRight } from "lucide-react";

const slides = [
  {
    icon: BookOpen,
    title: "Learn In-Demand Skills",
    description: "Master Graphic Design, Web Development, AI Tools, Digital Marketing and more",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Briefcase,
    title: "Get Internship Opportunities",
    description: "Apply for remote and company internships to gain real-world experience",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: TrendingUp,
    title: "Build Your Career",
    description: "Access job portal, earn certificates, and connect with mentors",
    gradient: "from-orange-500 to-red-500",
  },
];

export function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const handleSkip = () => {
    navigate("/login");
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-background flex flex-col">
      <div className="flex justify-end p-6">
        <button
          onClick={handleSkip}
          className="text-muted-foreground text-sm px-4 py-2 hover:text-foreground transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <div className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${slide.gradient} flex items-center justify-center mb-12 shadow-xl`}>
              <Icon className="w-16 h-16 text-white" strokeWidth={1.5} />
            </div>

            <h2 className="text-2xl font-semibold text-foreground mb-4 max-w-xs">
              {slide.title}
            </h2>

            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-8 pb-12 space-y-6">
        <div className="flex gap-2 justify-center">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-primary"
                  : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
        >
          {currentSlide < slides.length - 1 ? "Next" : "Get Started"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
