import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Download, Share2, Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Complete Web Development",
    issuedDate: "March 15, 2026",
    id: "CERT-2026-001234",
    course: "Web Development Bootcamp",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Advanced Graphic Design",
    issuedDate: "February 20, 2026",
    id: "CERT-2026-001189",
    course: "Graphic Design Masterclass",
    color: "from-pink-500 to-rose-500",
  },
];

export function CertificateScreen() {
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
          <h1 className="text-xl font-semibold">My Certificates</h1>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-2xl border border-border/50 overflow-hidden"
          >
            <div className={`h-40 bg-gradient-to-br ${cert.color} p-6 flex flex-col justify-between relative`}>
              <div className="absolute top-6 right-6 opacity-20">
                <Award className="w-24 h-24 text-white" strokeWidth={1} />
              </div>
              <div className="relative z-10">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold text-lg">{cert.title}</h3>
              </div>
              <div className="relative z-10">
                <p className="text-white/90 text-sm">Certificate of Completion</p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Course</p>
                <p className="text-sm font-medium text-foreground">{cert.course}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Issued Date</p>
                  <p className="text-sm font-medium text-foreground">{cert.issuedDate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Certificate ID</p>
                  <p className="text-sm font-medium text-foreground">{cert.id}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-medium flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button className="px-4 bg-secondary rounded-xl flex items-center justify-center">
                  <Share2 className="w-4 h-4 text-foreground" />
                </button>
                <button className="px-4 bg-secondary rounded-xl flex items-center justify-center">
                  <ExternalLink className="w-4 h-4 text-foreground" />
                </button>
              </div>

              <button className="w-full py-2.5 text-sm text-primary font-medium">
                Share on LinkedIn
              </button>
            </div>
          </motion.div>
        ))}

        <div className="bg-secondary/30 border border-dashed border-border rounded-2xl p-8 text-center">
          <Award className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-2">Earn More Certificates</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Complete courses to earn certificates
          </p>
          <button
            onClick={() => navigate("/app/categories")}
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-medium"
          >
            Browse Courses
          </button>
        </div>
      </div>
    </div>
  );
}
