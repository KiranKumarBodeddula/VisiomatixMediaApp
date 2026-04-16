import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, FileText, Image, Zap, Wand2, Sparkles } from "lucide-react";

const tools = [
  {
    icon: FileText,
    name: "Resume Builder",
    description: "Create professional resumes with AI",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Image,
    name: "AI Thumbnail Maker",
    description: "Generate eye-catching thumbnails",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    name: "Logo Generator",
    description: "Design unique logos instantly",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: Wand2,
    name: "Content Generator",
    description: "Create engaging content with AI",
    color: "from-green-500 to-emerald-500",
  },
];

export function AIToolsScreen() {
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
          <h1 className="text-xl font-semibold">AI Tools</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-4 right-4 opacity-20">
            <Sparkles className="w-24 h-24" />
          </div>
          <div className="relative z-10">
            <h2 className="font-bold text-xl mb-2">AI-Powered Tools</h2>
            <p className="text-white/90 text-sm mb-4">
              Boost your productivity with our AI tools
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-xs">
                Free for students
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border/50 p-5 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${tool.color} rounded-2xl flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{tool.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{tool.description}</p>
                    <button className="text-primary text-sm font-medium">
                      Try Now →
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="bg-secondary/30 border border-dashed border-border rounded-2xl p-8 text-center">
          <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-2">More Tools Coming Soon</h3>
          <p className="text-sm text-muted-foreground">
            We're constantly adding new AI tools to help you succeed
          </p>
        </div>
      </div>
    </div>
  );
}
