type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "LANGUAGES",
    items: [
      "TypeScript",
      "JavaScript",
      "Dart",
      "PHP",
      "Python",
      "SQL / HTML & CSS",
    ],
  },
  {
    category: "FRAMEWORKS & LIBS",
    items: [
      "Next.js (React)",
      "Flutter",
      "Laravel",
      "Tailwind CSS",
      "Radix UI",
    ],
  },
  {
    category: "ARCHITECTURE & STATE",
    items: [
      "Clean Architecture",
      "BLoC Pattern",
      "Provider / GetX",
      "MVC / MVVM",
      "RESTful API Integration",
    ],
  },
  {
    category: "TOOLS & DATABASES",
    items: [
      "Supabase (PostgreSQL)",
      "MySQL",
      "Git / GitHub",
      "Vercel / Railway",
      "GitHub Actions (CI/CD)",
    ],
  },
];
