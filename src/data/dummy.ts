export type User = {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
  bio: string;
  skills: string[];
  location: string;
};

export type Stat = {
  label: string;
  value: string;
};

export const appInfo = {
  title: "Team Hub",
  tagline: "Meet the people behind the product",
};

export const stats: Stat[] = [
  { label: "Team members", value: "6" },
  { label: "Projects", value: "24" },
  { label: "Countries", value: "4" },
];

export const users: User[] = [
  {
    id: "1",
    name: "Rakibul Islam",
    role: "Lead Developer",
    email: "rakibul@example.com",
    avatar: "RI",
    bio: "Builds mobile apps with React Native and Expo. Loves clean UI and fast iteration.",
    skills: ["React Native", "TypeScript", "Expo"],
    location: "Dhaka, Bangladesh",
  },
  {
    id: "2",
    name: "Sarah Chen",
    role: "Product Designer",
    email: "sarah@example.com",
    avatar: "SC",
    bio: "Turns user research into interfaces people enjoy using every day.",
    skills: ["Figma", "UX Research", "Design Systems"],
    location: "Singapore",
  },
  {
    id: "3",
    name: "Marcus Johnson",
    role: "Backend Engineer",
    email: "marcus@example.com",
    avatar: "MJ",
    bio: "Designs APIs and data models that scale with the team.",
    skills: ["Node.js", "PostgreSQL", "AWS"],
    location: "Austin, USA",
  },
  {
    id: "4",
    name: "Priya Sharma",
    role: "QA Engineer",
    email: "priya@example.com",
    avatar: "PS",
    bio: "Keeps releases stable with thoughtful test coverage and automation.",
    skills: ["Detox", "Jest", "CI/CD"],
    location: "Mumbai, India",
  },
  {
    id: "5",
    name: "Alex Rivera",
    role: "DevOps",
    email: "alex@example.com",
    avatar: "AR",
    bio: "Ships confidently with pipelines, monitoring, and infra as code.",
    skills: ["Docker", "Kubernetes", "Terraform"],
    location: "Barcelona, Spain",
  },
  {
    id: "6",
    name: "Emma Wilson",
    role: "Project Manager",
    email: "emma@example.com",
    avatar: "EW",
    bio: "Aligns roadmap, stakeholders, and delivery so the team can focus.",
    skills: ["Agile", "Roadmapping", "Stakeholders"],
    location: "London, UK",
  },
];

export function getUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}
