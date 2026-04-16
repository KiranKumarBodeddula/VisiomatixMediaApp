import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, MapPin, Briefcase, DollarSign, Clock, Upload } from "lucide-react";

const jobs = [
  {
    company: "Google",
    role: "Frontend Developer",
    location: "Mountain View, CA",
    type: "Full-time",
    salary: "$120k - $180k",
    experience: "2-4 years",
    logo: "from-blue-500 to-cyan-500",
    posted: "1 day ago",
  },
  {
    company: "Meta",
    role: "UI/UX Designer",
    location: "Remote",
    type: "Full-time",
    salary: "$110k - $160k",
    experience: "3-5 years",
    logo: "from-indigo-500 to-purple-500",
    posted: "3 days ago",
  },
  {
    company: "Amazon",
    role: "Full Stack Developer",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$130k - $190k",
    experience: "4-6 years",
    logo: "from-orange-500 to-amber-500",
    posted: "5 days ago",
  },
];

export function JobPortalScreen() {
  const navigate = useNavigate();
  const [hasResume, setHasResume] = useState(false);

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
          <h1 className="text-xl font-semibold">Job Portal</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {!hasResume && (
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-5 text-white">
            <h3 className="font-semibold mb-2">Upload Your Resume</h3>
            <p className="text-white/90 text-sm mb-4">
              Get better job matches and faster applications
            </p>
            <button
              onClick={() => setHasResume(true)}
              className="bg-white text-orange-600 px-5 py-2.5 rounded-xl text-sm font-medium shadow-lg flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload Resume
            </button>
          </div>
        )}

        <div className="space-y-4">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl border border-border/50 p-5"
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${job.logo} rounded-2xl flex-shrink-0`}
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{job.role}</h3>
                  <p className="text-sm text-muted-foreground">{job.company}</p>
                  <p className="text-xs text-muted-foreground mt-1">{job.posted}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="w-4 h-4" />
                  <span>{job.type} • {job.experience}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground font-medium">
                  <DollarSign className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-medium">
                  Apply Now
                </button>
                <button className="px-4 bg-secondary rounded-xl text-foreground font-medium">
                  Save
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
