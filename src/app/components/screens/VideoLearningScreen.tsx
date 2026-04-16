import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, Pause, FileText, Download, MessageCircle, CheckCircle } from "lucide-react";

export function VideoLearningScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"lessons" | "notes" | "resources" | "qa">("lessons");
  const [isPlaying, setIsPlaying] = useState(false);

  const lessons = [
    { title: "Introduction to HTML", duration: "8:45", completed: true },
    { title: "HTML Tags & Elements", duration: "12:30", completed: true },
    { title: "Forms & Input Types", duration: "15:20", completed: false, current: true },
    { title: "Semantic HTML", duration: "10:15", completed: false },
    { title: "HTML Best Practices", duration: "9:30", completed: false },
  ];

  const resources = [
    { name: "HTML Cheat Sheet.pdf", size: "2.4 MB" },
    { name: "Practice Files.zip", size: "5.1 MB" },
    { name: "Code Examples.zip", size: "1.8 MB" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="relative bg-black aspect-video">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-10 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-xl flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary to-accent">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-primary" fill="currentColor" />
            ) : (
              <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
            )}
          </button>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-black/60 backdrop-blur-sm rounded-xl p-3">
            <h3 className="text-white font-semibold text-sm mb-2">
              Forms & Input Types
            </h3>
            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{ width: "35%" }} />
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-white/80">
              <span>5:24</span>
              <span>15:20</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex border-b border-border bg-card">
        <button
          onClick={() => setActiveTab("lessons")}
          className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
            activeTab === "lessons" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          Lessons
          {activeTab === "lessons" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("notes")}
          className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
            activeTab === "notes" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          Notes
          {activeTab === "notes" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("resources")}
          className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
            activeTab === "resources" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          Resources
          {activeTab === "resources" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("qa")}
          className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
            activeTab === "qa" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          Q&A
          {activeTab === "qa" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === "lessons" && (
          <div className="p-4 space-y-2">
            {lessons.map((lesson, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border transition-all ${
                  lesson.current
                    ? "bg-primary/5 border-primary"
                    : "bg-card border-border/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  {lesson.completed ? (
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <Play className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-foreground">{lesson.title}</h4>
                    <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "notes" && (
          <div className="p-4">
            <textarea
              placeholder="Take your notes here..."
              className="w-full h-64 bg-card border border-border rounded-xl p-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
            />
            <button className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium mt-3">
              Save Notes
            </button>
          </div>
        )}

        {activeTab === "resources" && (
          <div className="p-4 space-y-3">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-card border border-border/50 rounded-xl p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-foreground">{resource.name}</h4>
                    <p className="text-xs text-muted-foreground">{resource.size}</p>
                  </div>
                </div>
                <button className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                  <Download className="w-4 h-4 text-white" />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "qa" && (
          <div className="p-4">
            <div className="bg-card border border-border/50 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-medium text-sm text-foreground">John Doe</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    How do I handle form validation in HTML5?
                  </p>
                  <p className="text-xs text-primary mt-2">2 replies</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask a question..."
                className="flex-1 bg-card border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
