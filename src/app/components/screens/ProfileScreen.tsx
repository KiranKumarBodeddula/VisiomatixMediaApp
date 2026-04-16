import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Settings,
  Award,
  BookOpen,
  TrendingUp,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Edit2,
} from "lucide-react";

const stats = [
  { label: "Courses", value: "12", icon: BookOpen },
  { label: "Certificates", value: "5", icon: Award },
  { label: "Progress", value: "68%", icon: TrendingUp },
];

const enrolledCourses = [
  {
    title: "Complete Web Development",
    progress: 65,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Graphic Design Masterclass",
    progress: 40,
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "AI Content Creation",
    progress: 25,
    color: "from-green-500 to-emerald-500",
  },
];

const skills = ["React", "JavaScript", "UI/UX Design", "Photoshop", "Figma", "Node.js"];

function getProgressWidthClass(progress: number): string {
  if (progress === 65) {
    return "w-[65%]";
  }
  if (progress === 40) {
    return "w-[40%]";
  }
  if (progress === 25) {
    return "w-[25%]";
  }
  return "w-0";
}

export function ProfileScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="bg-gradient-to-br from-primary via-[#2a4a7c] to-accent px-6 pt-12 pb-20 rounded-b-3xl relative">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-white text-xl font-semibold">Profile</h1>
          <button
            onClick={() => navigate("/app/settings")}
            className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl" />
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <Edit2 className="w-4 h-4 text-primary" />
            </button>
          </div>
          <h2 className="text-white text-2xl font-bold mb-1">John Doe</h2>
          <p className="text-white/80 text-sm mb-4">Student</p>
        </div>
      </div>

      <div className="px-6 -mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl shadow-lg border border-border/50 p-5"
        >
          <div className="grid grid-cols-3 gap-4 mb-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">john.doe@email.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">+1 234 567 8900</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">New York, USA</span>
            </div>
          </div>
        </motion.div>

        <div className="mt-6">
          <h3 className="font-semibold text-foreground mb-3">My Skills</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground">Enrolled Courses</h3>
            <button
              onClick={() => navigate("/app/categories")}
              className="text-primary text-sm flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {enrolledCourses.map((course, index) => (
              <div
                key={index}
                className="bg-card rounded-xl border border-border/50 p-4"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${course.color} rounded-xl flex-shrink-0`}
                  />
                  <h4 className="font-medium text-sm text-foreground flex-1">
                    {course.title}
                  </h4>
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
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <button
            onClick={() => navigate("/app/certificates")}
            className="w-full bg-card border border-border/50 rounded-xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-primary" />
              <span className="font-medium">My Certificates</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button
            onClick={() => navigate("/app/wallet")}
            className="w-full bg-card border border-border/50 rounded-xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="font-medium">Wallet & Payments</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
