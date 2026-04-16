import type { LucideIcon } from "lucide-react";

export interface CourseCategory {
  icon: LucideIcon;
  name: string;
  courses: number;
  color: string;
}

export interface PopularCourse {
  id: number;
  title: string;
  mentor: string;
  rating: number;
  students: number;
  duration: string;
  progress: number;
  thumbnail: string;
}

export interface UpcomingLiveClass {
  title: string;
  time: string;
  mentor: string;
  attendees: number;
}
