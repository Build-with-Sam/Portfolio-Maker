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
    id: "project-one",
    name: "Your First App",
    shortDesc: "A placeholder — replace with your real project.",
    fullDesc:
      "Add your project description here. What was the problem? What did you build? What was the result? You can update this anytime.",
    tags: ["Mobile App", "iOS & Android"],
    images: [],
    videos: [],
    highlights: [
      "Replace this with a real feature or outcome",
      "Add the tech stack you used",
      "Mention the client or industry",
      "Include a timeline or delivery highlight",
    ],
  },
  {
    id: "project-two",
    name: "Your Second App",
    shortDesc: "A placeholder — replace with your real project.",
    fullDesc:
      "Add your project description here. What problem did this solve? Who was the client? What stack did you use? Update this anytime.",
    tags: ["Mobile App", "Firebase"],
    images: [],
    videos: [],
    highlights: [
      "Replace this with a real feature or outcome",
      "Add the tech stack you used",
      "Mention the client or industry",
      "Include a timeline or delivery highlight",
    ],
  },
  {
    id: "project-three",
    name: "Your Third App",
    shortDesc: "A placeholder — replace with your real project.",
    fullDesc:
      "Add your project description here. Describe the app, the client, and the outcome. Keep it concise but compelling.",
    tags: ["Mobile App", "UI/UX"],
    images: [],
    videos: [],
    highlights: [
      "Replace this with a real feature or outcome",
      "Add the tech stack you used",
      "Mention the client or industry",
      "Include a timeline or delivery highlight",
    ],
  },
];
