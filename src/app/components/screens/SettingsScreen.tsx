import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Moon,
  Globe,
  Lock,
  Bell,
  HelpCircle,
  Shield,
  LogOut,
  ChevronRight,
} from "lucide-react";

export function SettingsScreen() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  // ✅ ADDED
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-card border-b border-border/50 backdrop-blur-xl px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/app/profile")}
            className="w-10 h-10 bg-secondary/50 rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">Settings</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">

        {/* Preferences */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3 px-2">
            Preferences
          </h3>

          <div className="space-y-2">

            {/* Dark Mode */}
            <div className="bg-card rounded-xl border border-border/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Toggle dark theme</p>
                </div>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-7 rounded-full ${darkMode ? "bg-primary" : "bg-border"}`}
              />
            </div>

            {/* Language */}
            <button className="w-full bg-card rounded-xl border border-border/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium text-sm">Language</p>
                  <p className="text-xs text-muted-foreground">English</p>
                </div>
              </div>
              <ChevronRight />
            </button>

            {/* Notifications */}
            <div className="bg-card rounded-xl border border-border/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Notifications</p>
                  <p className="text-xs text-muted-foreground">Push notifications</p>
                </div>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-7 rounded-full ${notifications ? "bg-primary" : "bg-border"}`}
              />
            </div>

          </div>
        </div>

        {/* Account & Security */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3 px-2">
            Account & Security
          </h3>

          <div className="space-y-2">

            {/* 🔥 CHANGE PASSWORD (UPDATED ONLY) */}
            <button
              onClick={() => setShowModal(true)}
              className="w-full bg-card rounded-xl border border-border/50 p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium text-sm">Change Password</p>
                  <p className="text-xs text-muted-foreground">Update your password</p>
                </div>
              </div>
              <ChevronRight />
            </button>

            {/* Privacy */}
            <button className="w-full bg-card rounded-xl border border-border/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium text-sm">Privacy Policy</p>
                  <p className="text-xs text-muted-foreground">Read our privacy policy</p>
                </div>
              </div>
              <ChevronRight />
            </button>

          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3 px-2">
            Support
          </h3>

          <button className="w-full bg-card rounded-xl border border-border/50 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="font-medium text-sm">Help & Support</p>
                <p className="text-xs text-muted-foreground">Get help with your account</p>
              </div>
            </div>
            <ChevronRight />
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={() => navigate("/login")}
          className="w-full bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl p-4 flex items-center justify-center gap-2 font-medium"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>

      </div>

      {/* 🔥 POPUP */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-80 rounded-2xl p-6">

            <h2 className="text-lg font-semibold mb-4">Change Password</h2>

            <input type="password" placeholder="Current Password" className="w-full border p-2 rounded-lg mb-3" />
            <input type="password" placeholder="New Password" className="w-full border p-2 rounded-lg mb-3" />
            <input type="password" placeholder="Confirm Password" className="w-full border p-2 rounded-lg mb-4" />

            <div className="flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded-lg">
                Cancel
              </button>

              <button
                onClick={() => {
                  alert("Password Updated!");
                  setShowModal(false);
                }}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg"
              >
                Update
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}