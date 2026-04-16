import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, MapPin, Clock, DollarSign, Briefcase, Filter } from "lucide-react";

const internships = [
  {
    company: "TechCorp Inc.",
    role: "UI/UX Design Intern",
    location: "Remote",
    duration: "3 months",
    stipend: "$500/month",
    type: "Part-time",
    logo: "from-blue-500 to-cyan-500",
    posted: "2 days ago",
  },
  {
    company: "Digital Solutions",
    role: "Web Development Intern",
    location: "Remote",
    duration: "6 months",
    stipend: "$600/month",
    type: "Full-time",
    logo: "from-purple-500 to-pink-500",
    posted: "1 week ago",
  },
  {
    company: "Creative Studio",
    role: "Graphic Design Intern",
    location: "New York, USA",
    duration: "4 months",
    stipend: "$700/month",
    type: "Part-time",
    logo: "from-orange-500 to-red-500",
    posted: "3 days ago",
  },
  {
    company: "Marketing Pro",
    role: "Digital Marketing Intern",
    location: "Remote",
    duration: "3 months",
    stipend: "$450/month",
    type: "Part-time",
    logo: "from-green-500 to-emerald-500",
    posted: "5 days ago",
  },
];

export function InternshipPortalScreen() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-card border-b border-border/50 backdrop-blur-xl px-6 py-4">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate("/app")}
            className="w-10 h-10 bg-secondary/50 rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">Internships</h1>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 no-scrollbar">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-foreground"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveFilter("remote")}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === "remote"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-foreground"
            }`}
          >
            Remote
          </button>
          <button
            onClick={() => setActiveFilter("onsite")}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === "onsite"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-foreground"
            }`}
          >
            On-site
          </button>
          <button className="w-10 h-10 bg-secondary/50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {internships.map((internship, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-2xl border border-border/50 p-5"
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className={`w-14 h-14 bg-gradient-to-br ${internship.logo} rounded-2xl flex-shrink-0`}
              />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{internship.role}</h3>
                <p className="text-sm text-muted-foreground">{internship.company}</p>
                <p className="text-xs text-muted-foreground mt-1">{internship.posted}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{internship.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{internship.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <DollarSign className="w-4 h-4" />
                <span>{internship.stipend}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Briefcase className="w-4 h-4" />
                <span>{internship.type}</span>
              </div>
            </div>

            <button className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium">
              Apply Now
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
