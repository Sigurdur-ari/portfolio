export const personal = {
  name: "Sigurður Ari",
  title: "CS Graduate · VR/AR Developer",
  tagline:
    "Recent computer science graduate with a passion for immersive technology. Pursuing a Master's in VR/AR Technology at Lund University.",
  email: "sigurdur.ari@gmail.com",
  socials: {
    github: "https://github.com/sigurdur-ari",
    linkedin: "https://linkedin.com/in/sigurður-ari-stefánsson-8441062aa",
  },
  education: [
    {
      degree: "B.Sc. Computer Science",
      school: "University of Iceland",
      year: "2026",
    },
    {
      degree: "M.Sc. Virtual Reality & Augmented Reality",
      school: "Lund University",
      year: "2028 (expected)",
    },
  ],
  skills: {
    languages: ["TypeScript", "Python", "C#", "C++", "JavaScript"],
    frameworks: ["React", "Next.js", "Three.js", "Node.js"],
    tools: ["Git", "Unity", "Unreal Engine", "Docker", "VS Code"],
    vrAr: ["Unity XR", "OpenXR", "WebXR", "ARKit", "ARCore"],
  },
} as const;
