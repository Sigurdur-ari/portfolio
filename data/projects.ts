export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "A brief description of your first featured project. Explain what it does, what problem it solves, and highlight the key technologies used.",
    techStack: ["React", "TypeScript", "Node.js"],
    githubUrl: "https://github.com/sigurdur/project-one",
    liveUrl: "https://project-one.vercel.app",
  },
  {
    title: "Project Two",
    description:
      "A brief description of your second featured project. Explain what it does, what problem it solves, and highlight the key technologies used.",
    techStack: ["Unity", "C#", "OpenXR"],
    githubUrl: "https://github.com/sigurdur/project-two",
  },
  {
    title: "Project Three",
    description:
      "A brief description of your third featured project. Explain what it does, what problem it solves, and highlight the key technologies used.",
    techStack: ["Python", "Three.js", "WebXR"],
    githubUrl: "https://github.com/sigurdur/project-three",
    liveUrl: "https://project-three.vercel.app",
  },
];
