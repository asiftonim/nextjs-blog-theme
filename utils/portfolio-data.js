// Portfolio data for Flutter Developer
export const portfolioData = {
  // Personal Information
  name: "Asif Tonim",
  title: "Flutter Developer",
  tagline: "Building Beautiful Cross-Platform Apps",
  email: "hello@asiftonim.dev",

  // Social Links
  social: {
    github: "https://github.com/asiftonim",
    linkedin: "https://linkedin.com/in/asiftonim",
    twitter: "https://twitter.com/asiftonim",
  },

  // About Section
  about: {
    bio: `I'm a passionate Flutter developer with expertise in building beautiful, high-performance cross-platform mobile applications. With a strong foundation in Dart and modern app development practices, I create seamless user experiences that work flawlessly on both iOS and Android.

My journey in mobile development has equipped me with deep knowledge of state management solutions, clean architecture patterns, and integration with various backend services including Firebase and REST APIs. I believe in writing clean, maintainable code and staying up-to-date with the latest Flutter ecosystem developments.`,
    experience: "3+ years",
    projectsCompleted: "25+",
    clients: "15+",
  },

  // Skills Section
  skills: {
    primary: [
      { name: "Flutter", level: 95 },
      { name: "Dart", level: 92 },
      { name: "Firebase", level: 88 },
      { name: "REST APIs", level: 90 },
    ],
    stateManagement: [
      { name: "Provider", level: 90 },
      { name: "GetX", level: 85 },
      { name: "Riverpod", level: 82 },
      { name: "BLoC", level: 80 },
    ],
    additional: [
      "UI/UX Design",
      "Git & GitHub",
      "CI/CD",
      "App Store Deployment",
      "Play Store Deployment",
      "Responsive Design",
      "Animation & Motion",
      "SQLite & Hive",
      "Push Notifications",
      "Google Maps Integration",
    ],
  },

  // Projects Section
  projects: [
    {
      id: 1,
      title: "EcoTrack - Sustainability App",
      description: "A comprehensive sustainability tracking app that helps users monitor their carbon footprint, track eco-friendly habits, and earn rewards for sustainable choices. Features include daily challenges, community leaderboards, and integration with smart home devices.",
      technologies: ["Flutter", "Firebase", "Provider", "Google Maps API"],
      github: "https://github.com/asiftonim/ecotrack",
      liveUrl: "https://play.google.com/store/apps/details?id=com.ecotrack",
      image: "/images/projects/ecotrack.png",
      featured: true,
    },
    {
      id: 2,
      title: "HealthMate - Fitness Companion",
      description: "An all-in-one fitness and health tracking application with workout routines, meal planning, water intake monitoring, and sleep analysis. Integrated with wearable devices for real-time health metrics.",
      technologies: ["Flutter", "GetX", "REST API", "SQLite"],
      github: "https://github.com/asiftonim/healthmate",
      liveUrl: "https://apps.apple.com/app/healthmate",
      image: "/images/projects/healthmate.png",
      featured: true,
    },
    {
      id: 3,
      title: "TaskFlow - Project Management",
      description: "A beautiful project management app for teams with Kanban boards, real-time collaboration, file sharing, and deadline tracking. Features offline support and seamless sync across devices.",
      technologies: ["Flutter", "Riverpod", "Firebase", "Hive"],
      github: "https://github.com/asiftonim/taskflow",
      liveUrl: null,
      image: "/images/projects/taskflow.png",
      featured: true,
    },
    {
      id: 4,
      title: "CryptoWatch - Portfolio Tracker",
      description: "Real-time cryptocurrency portfolio tracker with price alerts, market analysis, and portfolio performance visualization. Supports multiple exchanges and wallets with secure data encryption.",
      technologies: ["Flutter", "BLoC", "REST API", "Charts"],
      github: "https://github.com/asiftonim/cryptowatch",
      liveUrl: "https://play.google.com/store/apps/details?id=com.cryptowatch",
      image: "/images/projects/cryptowatch.png",
      featured: false,
    },
    {
      id: 5,
      title: "FoodieExpress - Delivery App",
      description: "A feature-rich food delivery application with restaurant discovery, real-time order tracking, payment integration, and personalized recommendations based on user preferences.",
      technologies: ["Flutter", "Provider", "Firebase", "Stripe"],
      github: "https://github.com/asiftonim/foodieexpress",
      liveUrl: null,
      image: "/images/projects/foodieexpress.png",
      featured: false,
    },
    {
      id: 6,
      title: "StudyBuddy - E-Learning Platform",
      description: "An interactive e-learning app with video courses, quizzes, progress tracking, and peer discussion forums. Features downloadable content for offline learning and certificate generation.",
      technologies: ["Flutter", "GetX", "Firebase", "Video Player"],
      github: "https://github.com/asiftonim/studybuddy",
      liveUrl: "https://apps.apple.com/app/studybuddy",
      image: "/images/projects/studybuddy.png",
      featured: false,
    },
  ],

  // Testimonials Section
  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      content: "Working with Asif was an absolute pleasure. He delivered our app ahead of schedule with impeccable attention to detail. The Flutter expertise really showed in the smooth animations and performance.",
      avatar: "/images/testimonials/avatar1.png",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Manager, HealthTech Co.",
      content: "Asif's deep understanding of Flutter and mobile development helped us create an app that our users love. His communication was excellent throughout the project.",
      avatar: "/images/testimonials/avatar2.png",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Founder, EduLearn",
      content: "The quality of work exceeded our expectations. Asif brought creative solutions to complex problems and was always proactive in suggesting improvements.",
      avatar: "/images/testimonials/avatar3.png",
    },
  ],

  // Resume
  resumeUrl: "/resume.pdf",
};

export default portfolioData;
