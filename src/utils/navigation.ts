import type { NavigationItem } from "../types";

export const navigationItems: NavigationItem[] = [
  { id: "dashboard", label: "Overview", icon: "layout", description: "Your placement readiness at a glance." },
  { id: "pathways", label: "Career pathways", icon: "compass", description: "Explore roles and the skills they require." },
  { id: "assessment", label: "Skill assessment", icon: "clipboard", description: "A future module for role-specific assessments." },
  { id: "roadmap", label: "Learning roadmap", icon: "map", description: "A future module for your personalized learning plan." },
  { id: "interviews", label: "Mock interviews", icon: "messages", description: "A future module for guided interview practice." },
  { id: "progress", label: "Progress", icon: "chart", description: "Review your learning activity and readiness." },
];

export function getCurrentRoute(): string {
  const route = window.location.hash.replace(/^#\/?/, "").split("/")[0];
  return route || "home";
}
