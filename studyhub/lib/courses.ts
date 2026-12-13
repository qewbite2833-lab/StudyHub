export type Course = {
  id: number;
  title: string;
  category: string;
  level: string;
  duration: string;
  price: string;
  icon: string;
  color: string;
  description: string;
};

export const courses: Course[] = [
  {
    id: 1,
    title: "Complete Web Development",
    category: "Programming",
    level: "Beginner",
    duration: "8 weeks",
    price: "$19",
    icon: "💻",
    color: "from-blue-500 to-indigo-600",
    description: "Learn HTML, CSS, JavaScript and build your first website."
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    category: "Design",
    level: "Beginner",
    duration: "6 weeks",
    price: "$19",
    icon: "🎨",
    color: "from-pink-500 to-purple-600",
    description: "Discover interface design, user experience and Figma."
  },
  {
    id: 3,
    title: "Python for Beginners",
    category: "Programming",
    level: "Beginner",
    duration: "5 weeks",
    price: "$19",
    icon: "🐍",
    color: "from-emerald-500 to-teal-600",
    description: "Start programming with Python and learn the basics."
  },
  {
    id: 4,
    title: "Digital Marketing",
    category: "Marketing",
    level: "Intermediate",
    duration: "4 weeks",
    price: "$19",
    icon: "📈",
    color: "from-orange-500 to-red-500",
    description: "Explore social media, marketing strategies and analytics."
  },
  {
    id: 5,
    title: "Graphic Design Masterclass",
    category: "Design",
    level: "Advanced",
    duration: "7 weeks",
    price: "$29",
    icon: "✏️",
    color: "from-violet-500 to-blue-600",
    description: "Improve your visual design and creative skills."
  },
  {
    id: 6,
    title: "Business Fundamentals",
    category: "Business",
    level: "Beginner",
    duration: "3 weeks",
    price: "$29",
    icon: "💼",
    color: "from-amber-500 to-orange-600",
    description: "Understand business models and entrepreneurship."
  },
  {
    id: 7,
    title: "React & Next.js",
    category: "Programming",
    level: "Advanced",
    duration: "8 weeks",
    price: "$39",
    icon: "⚛️",
    color: "from-cyan-500 to-blue-600",
    description: "Build modern interactive websites with React and Next.js."
  },
  {
    id: 8,
    title: "Content Creation",
    category: "Marketing",
    level: "Intermediate",
    duration: "4 weeks",
    price: "$49",
    icon: "📸",
    color: "from-rose-500 to-pink-600",
    description: "Learn to create engaging digital content."
  }
];