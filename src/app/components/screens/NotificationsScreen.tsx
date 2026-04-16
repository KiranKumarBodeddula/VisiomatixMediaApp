import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Award,
  Briefcase,
  MessageCircle,
  BookOpen,
} from "lucide-react";

type Notification = {
  id: number;
  type: "course" | "achievement" | "job" | "community";
  title: string;
  message: string;
  time: string;
  unread: boolean;
  color: string;
};

export function NotificationsScreen() {
  const navigate = useNavigate();

  const iconMap: Record<Notification["type"], any> = {
    course: BookOpen,
    achievement: Award,
    job: Briefcase,
    community: MessageCircle,
  };

  // ✅ MIXED DATA (CORRECT)
  const defaultData: Notification[] = [
    {
      id: 1,
      type: "course",
      title: "New lesson available",
      message: "Complete Web Development - Module 5 is now available",
      time: "5 min ago",
      unread: true,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      type: "achievement",
      title: "Certificate earned!",
      message: "You've completed Graphic Design Masterclass",
      time: "2 hours ago",
      unread: true,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      type: "job",
      title: "New job match",
      message: "Frontend Developer position matches your skills",
      time: "1 day ago",
      unread: false,
      color: "from-orange-500 to-amber-500",
    },
    {
      id: 4,
      type: "community",
      title: "New message",
      message: "Sarah Johnson replied to your question",
      time: "2 days ago",
      unread: false,
      color: "from-green-500 to-emerald-500",
    },
  ];

  // ✅ USE sessionStorage (FIX)
  const [notificationList, setNotificationList] = useState<Notification[]>(() => {
    const saved = sessionStorage.getItem("notifications");
    return saved ? JSON.parse(saved) : defaultData;
  });

  useEffect(() => {
    sessionStorage.setItem("notifications", JSON.stringify(notificationList));
  }, [notificationList]);

  // ✅ MARK ALL READ
  const markAllAsRead = () => {
    const updated = notificationList.map((item) => ({
      ...item,
      unread: false,
    }));
    setNotificationList(updated);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* HEADER */}
      <div className="sticky top-0 z-10 bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/app")}
              className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-semibold">Notifications</h1>
          </div>

          <button
            onClick={markAllAsRead}
            className="text-blue-500 text-sm font-medium"
          >
            Mark all read
          </button>

        </div>
      </div>

      {/* LIST */}
      <div className="p-6 space-y-2">
        {notificationList.map((notification) => {
          const Icon = iconMap[notification.type] || Bell;

          return (
            <motion.div
              key={notification.id}
              className={`rounded-2xl border p-4 flex gap-4 ${
                notification.unread
                  ? "border-blue-200 bg-blue-50"
                  : "border-gray-200"
              }`}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${notification.color} rounded-xl flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              <div className="flex-1">
                <div className="flex justify-between">

                  <h3 className="font-semibold text-sm">
                    {notification.title}
                  </h3>

                  {notification.unread && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                  )}

                </div>

                <p className="text-sm text-gray-500">
                  {notification.message}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {notification.time}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}