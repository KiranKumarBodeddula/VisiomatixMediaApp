import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, Play, Users, Clock, Bell } from "lucide-react";

const upcomingClasses = [
  {
    title: "Building Modern UI with React",
    mentor: "Sarah Johnson",
    time: "Today, 6:00 PM",
    duration: "1.5 hours",
    attendees: 234,
    category: "Web Development",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Freelancing Success Strategies",
    mentor: "John Smith",
    time: "Tomorrow, 3:00 PM",
    duration: "1 hour",
    attendees: 156,
    category: "Career",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "AI Tools for Content Creation",
    mentor: "Alex Rivera",
    time: "Apr 14, 2:00 PM",
    duration: "2 hours",
    attendees: 421,
    category: "AI Tools",
    color: "from-green-500 to-emerald-500",
  },
];

const pastClasses = [
  {
    title: "Introduction to UI/UX Design",
    mentor: "Emma Wilson",
    date: "Apr 10, 2026",
    views: 1240,
    category: "UI/UX Design",
  },
  {
    title: "JavaScript ES6 Features",
    mentor: "Mike Chen",
    date: "Apr 8, 2026",
    views: 980,
    category: "Web Development",
  },
];

export function LiveClassesScreen() {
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
          <h1 className="text-xl font-semibold">Live Classes</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs font-medium">LIVE NOW</span>
              </div>
              <h3 className="font-semibold text-lg mb-1">
                Building Modern UI with React
              </h3>
              <p className="text-white/90 text-sm">Sarah Johnson</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm mb-4">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>234 watching</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>45 min remaining</span>
            </div>
          </div>
          <button className="w-full bg-white text-primary py-3 rounded-xl font-medium shadow-lg">
            Join Now
          </button>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Classes</h2>
          <div className="space-y-3">
            {upcomingClasses.map((cls, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border/50 overflow-hidden"
              >
                <div className={`h-3 bg-gradient-to-r ${cls.color}`} />
                <div className="p-4">
                  <span className="text-xs text-primary font-medium">{cls.category}</span>
                  <h3 className="font-semibold text-foreground mt-1 mb-2">{cls.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{cls.mentor}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{cls.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>{cls.attendees} registered</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-xl font-medium text-sm">
                      Register
                    </button>
                    <button className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center">
                      <Bell className="w-4 h-4 text-foreground" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Past Recordings</h2>
          <div className="space-y-3">
            {pastClasses.map((cls, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-4 border border-border/50 flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center flex-shrink-0">
                  <Play className="w-5 h-5 text-white" fill="currentColor" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm text-foreground">{cls.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {cls.mentor} • {cls.date}
                  </p>
                  <p className="text-xs text-primary mt-1">{cls.views.toLocaleString()} views</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
