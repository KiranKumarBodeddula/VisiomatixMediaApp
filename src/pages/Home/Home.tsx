import {
  Clock,
  Star,
  TrendingUp,
  Code,
  Palette,
  Video,
  Megaphone,
  Cpu,
  ChevronRight,
  Users,
  Play,
  Bell,
  Search,
} from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import type { CourseCategory, PopularCourse, UpcomingLiveClass } from "../../types/home";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";


const categories: CourseCategory[] = [
  { icon: Palette, name: "Graphic Design", courses: 12, color: "from-pink-500 to-rose-500" },
  { icon: Code, name: "Web Dev", courses: 18, color: "from-blue-500 to-cyan-500" },
  { icon: Video, name: "Video Editing", courses: 10, color: "from-purple-500 to-violet-500" },
  { icon: Megaphone, name: "Marketing", courses: 15, color: "from-orange-500 to-amber-500" },
  { icon: Cpu, name: "AI Tools", courses: 8, color: "from-green-500 to-emerald-500" },
  { icon: TrendingUp, name: "Freelancing", courses: 6, color: "from-indigo-500 to-blue-500" },
];

const popularCourses: PopularCourse[] = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    mentor: "Sarah Johnson",
    rating: 4.8,
    students: 2340,
    duration: "12 weeks",
    progress: 35,
    thumbnail: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Advanced Graphic Design Masterclass",
    mentor: "Mike Chen",
    rating: 4.9,
    students: 1890,
    duration: "8 weeks",
    progress: 0,
    thumbnail: "from-pink-500 to-rose-500",
  },
  {
    id: 3,
    title: "AI Content Creation Tools",
    mentor: "Alex Rivera",
    rating: 4.7,
    students: 3200,
    duration: "6 weeks",
    progress: 0,
    thumbnail: "from-purple-500 to-violet-500",
  },
];

const upcomingLive: UpcomingLiveClass[] = [
  {
    title: "Building Modern UI with React",
    time: "Today, 6:00 PM",
    mentor: "Sarah Johnson",
    attendees: 234,
  },
  {
    title: "Freelancing Success Strategies",
    time: "Tomorrow, 3:00 PM",
    mentor: "John Smith",
    attendees: 156,
  },
];

function getProgressWidthClass(progress: number): string {
  if (progress === 35) {
    return "w-[35%]";
  }
  return "w-0";
}

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="bg-gradient-to-br from-primary via-[#2a4a7c] to-accent px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-white/80 text-sm mb-1">Welcome back,</p>
            <h1 className="text-white text-2xl font-semibold">John Doe</h1>
          </div>
          <button
            onClick={() => navigate("/app/notifications")}
            className="relative w-11 h-11 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
          <input
            type="text"
            placeholder="Search courses, skills..."
            className="w-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/60 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:bg-white/20 transition-all"
          />
        </div>
      </div>
      <HeroSection />
      <ServicesSection
        categories={categories}
        onViewAll={() => navigate("/app/categories")}
        onSelectCategory={() => navigate("/app/categories")}
      />

      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Continue Learning</h2>
        </div>

        <div className="space-y-3">
          {popularCourses.slice(0, 1).map((course) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigate(`/app/course/${course.id}`)}
              className="bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden"
            >
              <div className={`h-32 bg-gradient-to-br ${course.thumbnail} relative`}>
                <div className="absolute inset-0 bg-black/20" />
                <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl">
                  <Play className="w-6 h-6 text-primary ml-1" fill="currentColor" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2">{course.title}</h3>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>{course.mentor}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-primary font-medium">{course.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-primary rounded-full ${getProgressWidthClass(course.progress)}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Popular Courses</h2>
          <button
            onClick={() => navigate("/app/categories")}
            className="text-primary text-sm flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {popularCourses.slice(1).map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/app/course/${course.id}`)}
              className="bg-card rounded-2xl p-4 shadow-sm border border-border/50 flex gap-4"
            >
              <div
                className={`w-20 h-20 bg-gradient-to-br ${course.thumbnail} rounded-xl flex-shrink-0`}
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground text-sm mb-1 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">{course.mentor}</p>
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Upcoming Live Classes</h2>
          <button onClick={() => navigate("/app/live")} className="text-primary text-sm flex items-center gap-1">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {upcomingLive.map((live, index) => (
            <motion.div
              key={live.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-2xl p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Play className="w-5 h-5 text-white" fill="currentColor" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm mb-1">{live.title}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{live.mentor}</p>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1 text-primary">
                      <Clock className="w-3 h-3" />
                      <span>{live.time}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="w-3 h-3" />
                      <span>{live.attendees} attending</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
