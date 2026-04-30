export interface Project {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  images: string[];
  videos: string[];
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "healthtrack-pro",
    name: "HealthTrack Pro",
    shortDesc: "A wellness app for tracking daily habits and health metrics.",
    fullDesc:
      "HealthTrack Pro is a mobile wellness app designed to help users build and maintain healthy daily habits. It features intuitive habit tracking, health metric logging, streak rewards, and personalized insights — all delivered in a clean, engaging interface built with FlutterFlow and Firebase.",
    tags: ["FlutterFlow", "iOS", "Firebase"],
    images: [],
    videos: [],
    highlights: [
      "Habit tracking with streak system",
      "Real-time health metric dashboards",
      "Firebase Auth & Firestore backend",
      "Push notifications for daily reminders",
      "Launched on the App Store in 6 weeks",
    ],
  },
  {
    id: "shopease",
    name: "ShopEase",
    shortDesc: "Mobile-first e-commerce platform for local businesses.",
    fullDesc:
      "ShopEase is a mobile e-commerce platform built to help local businesses sell online with ease. It supports product listings, cart management, order tracking, and Stripe payment integration — all powered by Supabase for real-time data and FlutterFlow for rapid UI development.",
    tags: ["FlutterFlow", "Android", "Supabase"],
    images: [],
    videos: [],
    highlights: [
      "Full product catalog with search & filters",
      "Cart, checkout, and order tracking",
      "Supabase real-time database",
      "Stripe payment integration",
      "Admin dashboard for inventory management",
    ],
  },
  {
    id: "taskflow",
    name: "TaskFlow",
    shortDesc: "Productivity app for remote teams with real-time collaboration.",
    fullDesc:
      "TaskFlow is a cross-platform productivity app built for distributed teams. It allows users to create projects, assign tasks, track progress, and collaborate in real time. Built with FlutterFlow and Firebase, it runs seamlessly on both iOS and Android.",
    tags: ["FlutterFlow", "iOS & Android", "Firebase"],
    images: [],
    videos: [],
    highlights: [
      "Real-time task and project management",
      "Team collaboration with role-based access",
      "Firebase Firestore for live sync",
      "Cross-platform: iOS & Android",
      "In-app notifications and activity feed",
    ],
  },
];
