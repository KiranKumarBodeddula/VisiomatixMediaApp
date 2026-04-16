import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Search, MessageCircle, Users, Send } from "lucide-react";

const groups = [
  {
    name: "Web Development",
    members: 2340,
    lastActive: "2 min ago",
    color: "from-blue-500 to-cyan-500",
    unread: 5,
  },
  {
    name: "Graphic Design",
    members: 1890,
    lastActive: "10 min ago",
    color: "from-pink-500 to-rose-500",
    unread: 0,
  },
  {
    name: "UI/UX Design",
    members: 1560,
    lastActive: "1 hour ago",
    color: "from-purple-500 to-violet-500",
    unread: 2,
  },
  {
    name: "Digital Marketing",
    members: 980,
    lastActive: "3 hours ago",
    color: "from-orange-500 to-amber-500",
    unread: 0,
  },
];

const mentors = [
  {
    name: "Sarah Johnson",
    role: "Senior Developer",
    online: true,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Mike Chen",
    role: "Design Expert",
    online: true,
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "Alex Rivera",
    role: "Marketing Guru",
    online: false,
    color: "from-purple-500 to-violet-500",
  },
];

export function CommunityScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"groups" | "mentors">("groups");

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
          <h1 className="text-xl font-semibold">Community</h1>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search groups, mentors..."
            className="w-full bg-secondary/50 border border-border rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("groups")}
            className={`flex-1 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "groups"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-foreground"
            }`}
          >
            Groups
          </button>
          <button
            onClick={() => setActiveTab("mentors")}
            className={`flex-1 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "mentors"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-foreground"
            }`}
          >
            Mentors
          </button>
        </div>
      </div>

      <div className="p-6 space-y-3">
        {activeTab === "groups" && (
          <>
            {groups.map((group, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-2xl border border-border/50 p-4 flex items-center gap-4"
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${group.color} rounded-2xl flex items-center justify-center flex-shrink-0`}
                >
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{group.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>{group.members.toLocaleString()} members</span>
                    </div>
                    <span>•</span>
                    <span>{group.lastActive}</span>
                  </div>
                </div>
                {group.unread > 0 && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium">{group.unread}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </>
        )}

        {activeTab === "mentors" && (
          <>
            {mentors.map((mentor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-2xl border border-border/50 p-4 flex items-center gap-4"
              >
                <div className="relative">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${mentor.color} rounded-2xl flex-shrink-0`}
                  />
                  {mentor.online && (
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-card rounded-full" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{mentor.name}</h3>
                  <p className="text-xs text-muted-foreground">{mentor.role}</p>
                </div>
                <button className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </motion.div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
