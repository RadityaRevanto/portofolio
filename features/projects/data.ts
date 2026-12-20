export const projectTypes = ["Web", "Mobile", "AI / ML"] as const;
export type ProjectType = (typeof projectTypes)[number];

export type Project = {
  title: string;
  type: ProjectType;
  featured?: boolean;
  category: string;
  problem: string;
  solution: string;
  role: string;
  features: string[];
  imageAlt: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    title: "Swety Kos",
    type: "Web",
    featured: true,
    role: "Full-Stack Developer",
    category: "Student housing",
    problem:
      "Before visiting a boarding house, students need to know whether the rent, facilities and location fit their daily routine.",
    solution:
      "Swety Kos puts room photos, prices and facilities together so prospective tenants can narrow down their choices before contacting the owner.",
    features: [
      "Room photos and facilities",
      "Rental prices and location",
      "Direct contact for booking inquiries",
    ],
    imageAlt: "Swety Kos homepage showing the boarding house in Kudus",
    description:
      "A boarding house website where tenants can compare rooms, check prices and contact the owner to book.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/images/kost_swety.png",
    demoUrl: "https://swety-one.vercel.app/",
    githubUrl: "https://github.com/RadityaRevanto/swety",
  },
  {
    title: "Dinus Career Center",
    type: "Web",
    featured: true,
    role: "Full-Stack Developer",
    category: "Careers & recruitment",
    problem:
      "Students and graduates need a place to find openings, while the student association needs to keep track of listings and applicants.",
    solution:
      "A shared job board connects the university community with vacancies. Organizers use a dashboard to manage postings and follow applications.",
    features: [
      "Vacancies for students and alumni",
      "Job listing management",
      "Application tracking",
    ],
    imageAlt: "Dinus Career Center sign-in page for the recruitment dashboard",
    description:
      "A job board run by a student association for students and graduates of Universitas Dian Nuswantoro.",
    tags: ["Laravel", "PHP", "Tailwind CSS", "Supabase"],
    image: "/images/dcc.png",
    demoUrl: "https://dinus-career-center-web-production.up.railway.app/",
    githubUrl: "https://github.com/RadityaRevanto/dinus-career-center-web",
  },
  {
    title: "Skin Detection",
    type: "AI / ML",
    featured: true,
    role: "Full-Stack Developer",
    category: "Machine learning",
    problem:
      "Changes in skin can be hard to describe in words, which makes it difficult to search for similar examples.",
    solution:
      "The app uses a photo as the starting point and compares it with labeled images. The results are for exploration and do not provide a medical diagnosis.",
    features: [
      "Account registration",
      "Photo-based image comparison",
      "Visual summary of analysis results",
    ],
    imageAlt: "Skin Detection registration page and preview of a skin analysis",
    description:
      "A machine learning project that compares skin photos with a reference dataset to identify possible skin conditions.",
    tags: ["Next.js", "Radix UI", "TypeScript"],
    image: "/images/skin-detection.png",
    demoUrl: "https://face-skin-detection-rl8e.vercel.app/",
    githubUrl: "https://github.com/RadityaRevanto/face-skin-detection",
  },
];
