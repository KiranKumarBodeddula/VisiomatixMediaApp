import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Palette,
  Code,
  Video,
  Megaphone,
  Cpu,
  TrendingUp,
  Layers,
  Smartphone,
  Star,
  Users,
  Clock,
} from "lucide-react";

const categories = [
  {
    icon: Palette,
    name: "Graphic Design",
    courses: 12,
    color: "from-pink-500 to-rose-500",
    description: "Photoshop, Illustrator, UI/UX Design",
  },
  {
    icon: Code,
    name: "Web Development",
    courses: 18,
    color: "from-blue-500 to-cyan-500",
    description: "HTML, CSS, JavaScript, React",
  },
  {
    icon: Layers,
    name: "Full Stack Development",
    courses: 15,
    color: "from-indigo-500 to-purple-500",
    description: "MERN, MEAN, Python, Django",
  },
  {
    icon: Video,
    name: "Video Editing",
    courses: 10,
    color: "from-purple-500 to-violet-500",
    description: "Premiere Pro, After Effects, DaVinci",
  },
  {
    icon: Cpu,
    name: "AI Tools",
    courses: 8,
    color: "from-green-500 to-emerald-500",
    description: "ChatGPT, Midjourney, Stable Diffusion",
  },
  {
    icon: Megaphone,
    name: "Digital Marketing",
    courses: 15,
    color: "from-orange-500 to-amber-500",
    description: "SEO, Social Media, Email Marketing",
  },
  {
    icon: Smartphone,
    name: "UI/UX Design",
    courses: 9,
    color: "from-teal-500 to-cyan-500",
    description: "Figma, Adobe XD, User Research",
  },
  {
    icon: TrendingUp,
    name: "Freelancing & Career",
    courses: 6,
    color: "from-rose-500 to-pink-500",
    description: "Portfolio, Client Management, Upwork",
  },
];

const coursesData = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    category: "Web Development",
    rating: 4.8,
    students: 2340,
    duration: "12 weeks",
    price: "$99",
    thumbnail: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Advanced Graphic Design Masterclass",
    category: "Graphic Design",
    rating: 4.9,
    students: 1890,
    duration: "8 weeks",
    price: "$79",
    thumbnail: "from-pink-500 to-rose-500",
  },
  {
    id: 3,
    title: "AI Content Creation Tools 2026",
    category: "AI Tools",
    rating: 4.7,
    students: 3200,
    duration: "6 weeks",
    price: "$89",
    thumbnail: "from-green-500 to-emerald-500",
  },
];

export function CourseCategoriesScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-card border-b border-border/50 backdrop-blur-xl px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/app")}
            className="w-10 h-10 bg-secondary/50 rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">All Categories</h1>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <div className="grid grid-cols-1 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate("/app/categories")}
                className="bg-card rounded-2xl p-5 shadow-sm border border-border/50 hover:shadow-md transition-all text-left"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      {category.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-2">
                      {category.description}
                    </p>
                    <span className="text-xs text-primary font-medium">
                      {category.courses} courses available
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Featured Courses</h2>
          <div className="space-y-3">
            {coursesData.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => navigate(`/app/course/${course.id}`)}
                className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50"
              >
                <div className={`h-40 bg-gradient-to-br ${course.thumbnail}`} />
                <div className="p-4">
                  <span className="text-xs text-primary font-medium">
                    {course.category}
                  </span>
                  <h3 className="font-semibold text-foreground mt-1 mb-3">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    <span className="text-primary font-semibold">{course.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
