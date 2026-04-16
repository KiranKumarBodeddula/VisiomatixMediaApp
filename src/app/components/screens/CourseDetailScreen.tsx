import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Play,
  Star,
  Users,
  Clock,
  BookOpen,
  Award,
  Download,
  Share2,
  Heart,
} from "lucide-react";

export function CourseDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();

  const syllabus = [
    { title: "Introduction to Web Development", lessons: 5, duration: "45 min" },
    { title: "HTML & CSS Fundamentals", lessons: 12, duration: "2.5 hrs" },
    { title: "JavaScript Essentials", lessons: 15, duration: "3 hrs" },
    { title: "React.js Framework", lessons: 20, duration: "4 hrs" },
    { title: "Backend with Node.js", lessons: 18, duration: "3.5 hrs" },
    { title: "Database & APIs", lessons: 10, duration: "2 hrs" },
    { title: "Final Project", lessons: 8, duration: "5 hrs" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="relative">
        <div className="h-64 bg-gradient-to-br from-blue-500 to-cyan-500 relative">
          <div className="absolute inset-0 bg-black/20" />
          <button
            onClick={() => navigate(-1)}
            className="absolute top-6 left-6 w-10 h-10 bg-black/40 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="absolute top-6 right-6 flex gap-2">
            <button className="w-10 h-10 bg-black/40 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Share2 className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 bg-black/40 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </button>
          </div>
          <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl">
            <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
          </button>
        </div>
      </div>

      <div className="px-6 -mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-6 shadow-lg"
        >
          <span className="text-xs text-primary font-medium">Web Development</span>
          <h1 className="text-xl font-bold text-foreground mt-2 mb-4">
            Complete Web Development Bootcamp
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold">4.8</span>
              <span className="text-muted-foreground text-sm">(2,340)</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span className="text-sm">12,450 students</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full" />
              <div>
                <p className="font-medium text-sm">Sarah Johnson</p>
                <p className="text-xs text-muted-foreground">Senior Developer</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-secondary/50 rounded-xl p-3 text-center">
              <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="font-semibold text-sm">12 weeks</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3 text-center">
              <BookOpen className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Lessons</p>
              <p className="font-semibold text-sm">88 lessons</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3 text-center">
              <Award className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Certificate</p>
              <p className="font-semibold text-sm">Yes</p>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Course Price</p>
              <p className="text-3xl font-bold text-primary">$99</p>
            </div>
            <button
              onClick={() => navigate(`/app/learn/${id}`)}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium shadow-lg shadow-primary/20"
            >
              Enroll Now
            </button>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3">What you'll learn</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>Build responsive websites from scratch</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>Master React.js and modern JavaScript</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>Create full-stack applications with Node.js</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>Deploy your projects to production</span>
              </li>
            </ul>
          </div>
        </motion.div>

        <div className="mt-6">
          <h3 className="font-semibold text-foreground mb-4">Course Syllabus</h3>
          <div className="space-y-3">
            {syllabus.map((module, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-4 border border-border/50 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-foreground">{module.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {module.lessons} lessons • {module.duration}
                    </p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
