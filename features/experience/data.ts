type Role = {
  role: string;
  tags?: string[];
};

type Experience = {
  period: string;
  type: string;
  company: string;
  location?: string;
  locationType?: string;
} & ((Role & { description?: string }) | { roles: Role[] });

export const experiences: Experience[] = [
  {
    period: "Sep 2026 – Present",
    type: "INTERNSHIP",
    company: "Bengkel Koding",
    location: "Semarang, Central Java, Indonesia",
    locationType: "On-site",
    roles: [
      {
        role: "Teaching Assistant",
        tags: ["Teaching", "Laravel", "PHP"],
      },
      { role: "Project Leader" },
    ],
  },
  {
    period: "Oct 2026 – Nov 2026",
    type: "INTERNSHIP",
    role: "Apple Foundation Program Graduate",
    company: "Apple Developer Academy @ UC Surabaya",
    location: "Surabaya, East Java, Indonesia",
    locationType: "On-site",
    tags: [
      "Xcode",
      "Swift",
      "SwiftUI",
      "Product Planning",
      "Challenge-Based Learning (CBL)",
      "SwiftData",
    ],
  },
  {
    period: "Oct 2023 – Mar 2024",
    type: "INTERNSHIP",
    role: "Flutter Developer",
    company: "PT. Cipta Anya Nugraha",
    description:
      "Leading mobile development, driving architectural decisions, and building scalable apps with complex API integrations.",
    tags: ["Flutter", "Rest API", "Provider", "Clean Architecture"],
  },
];
