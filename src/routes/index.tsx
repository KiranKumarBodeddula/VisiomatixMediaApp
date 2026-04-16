import React from "react";
import { createBrowserRouter } from "react-router-dom";

import { AppLayout } from "../layouts/AppLayout";
import { Home } from "../pages/Home";
import { Courses } from "../pages/Courses";
import { Career } from "../pages/Career";
import { Community } from "../pages/Community";
import { Profile } from "../pages/Profile";
import { SplashScreen } from "../app/components/screens/SplashScreen";
import { OnboardingScreen } from "../app/components/screens/OnboardingScreen";
import { LoginScreen } from "../app/components/screens/LoginScreen";
import { SignupScreen } from "../app/components/screens/SignupScreen";
import { CourseDetailScreen } from "../app/components/screens/CourseDetailScreen";
import { VideoLearningScreen } from "../app/components/screens/VideoLearningScreen";
import { LiveClassesScreen } from "../app/components/screens/LiveClassesScreen";
import { JobPortalScreen } from "../app/components/screens/JobPortalScreen";
import { CertificateScreen } from "../app/components/screens/CertificateScreen";
import { AIToolsScreen } from "../app/components/screens/AIToolsScreen";
import { WalletScreen } from "../app/components/screens/WalletScreen";
import { NotificationsScreen } from "../app/components/screens/NotificationsScreen";
import { SettingsScreen } from "../app/components/screens/SettingsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/onboarding",
    element: <OnboardingScreen />,
  },
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/signup",
    element: <SignupScreen />,
  },
  {
    path: "/app",
    element: <AppLayout />,

    children: [
      { index: true, element: <Home /> },
      { path: "categories", element: <Courses /> },
      { path: "categories/:category", element: <Courses /> },
      { path: "course/:id", element: <CourseDetailScreen /> },
      { path: "learn/:id", element: <VideoLearningScreen /> },
      { path: "live", element: <LiveClassesScreen /> },
      { path: "internships", element: <Career /> },
      { path: "jobs", element: <JobPortalScreen /> },
      { path: "certificates", element: <CertificateScreen /> },
      { path: "community", element: <Community /> },
      { path: "ai-tools", element: <AIToolsScreen /> },
      { path: "profile", element: <Profile /> },
      { path: "wallet", element: <WalletScreen /> },
      { path: "notifications", element: <NotificationsScreen /> },
      { path: "settings", element: <SettingsScreen /> },
    ],
  },
]);
