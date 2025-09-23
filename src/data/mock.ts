import { AppUser } from "@/context/AuthContext";

export const avatars = [
  "/avatars/user1.svg",
  "/avatars/user2.svg",
  "/avatars/user3.svg",
];

export const mockUser: AppUser = {
  id: "u_demo",
  name: "Riya Patel",
  role: "participant",
  avatarUrl: avatars[0],
  badgeLevel: "gold",
  followers: 512,
  epaScore: 81,
  bio: "Design enthusiast and volunteer coordinator. Loves hackathons and Kajke meets.",
};

export const mockEvents = [
  { id: "e1", name: "Aarambh", date: "2025-01-14" },
  { id: "e2", name: "Sabrang", date: "2025-02-02" },
  { id: "e3", name: "TechFest", date: "2024-11-12" },
  { id: "e4", name: "Kajke Meetup", date: "2025-03-05" },
];

export const mockPeopleByEvent = [
  {
    id: "e1",
    name: "Aarambh",
    participants: [
      { name: "Riya Patel", avatar: avatars[0] },
      { name: "Arjun Verma", avatar: avatars[1] },
    ],
    cores: [
      { name: "Kavya", avatar: avatars[2] },
    ],
    volunteers: [
      { name: "Mohit", avatar: avatars[1] },
      { name: "Sara", avatar: avatars[2] },
    ],
  },
  {
    id: "e2",
    name: "Sabrang",
    participants: [{ name: "Neha", avatar: avatars[2] }],
    cores: [{ name: "Harsh", avatar: avatars[1] }],
    volunteers: [
      { name: "Ishaan", avatar: avatars[0] },
      { name: "Pooja", avatar: avatars[2] },
    ],
  },
];

export const mockSkills = [
  { name: "Leadership", score: 76 },
  { name: "Design", score: 68 },
  { name: "Communication", score: 82 },
  { name: "Planning", score: 71 },
];


