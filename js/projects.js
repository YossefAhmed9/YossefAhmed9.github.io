/**
 * Portfolio Projects Data
 * Easy data-driven architecture - simply add or update objects in this array
 * to add new projects or update existing screenshots and details.
 */

const projectsData = [
  {
    id: "el-amal",
    title: "El-Amal Medical App",
    category: "medical",
    categoryLabel: "Healthcare & Booking",
    description: "A comprehensive medical booking & healthcare platform built for doctors and patients. Features over 20 custom app screens including doctor search, ratings, schedule management, and instant booking.",
    github: "https://github.com/YossefAhmed9/El-Amal-Center",
    demo: "",
    tags: ["Flutter", "Dart", "REST API", "State Management", "Medical UI", "Clean Architecture"],
    featured: true,
    screenshots: [
      { src: "markaz elamal/elamal-screenshot (1).jpg", alt: "El-Amal Home & Categories" },
      { src: "markaz elamal/elamal-screenshot (2).jpg", alt: "Doctor Profiles & Ratings" },
      { src: "markaz elamal/elamal-screenshot (3).jpg", alt: "Appointment Booking View" },
      { src: "markaz elamal/elamal-screenshot (4).jpg", alt: "Medical Departments Search" },
      { src: "markaz elamal/elamal-screenshot (5).jpg", alt: "Doctor Availability Calendar" },
      { src: "markaz elamal/elamal-screenshot (6).jpg", alt: "Patient Medical Records" },
      { src: "markaz elamal/elamal-screenshot (7).jpg", alt: "Booking Confirmation & Status" },
      { src: "markaz elamal/elamal-screenshot (8).jpg", alt: "Patient Reviews & Feedback" },
      { src: "markaz elamal/elamal-screenshot (9).jpg", alt: "User Profile & Medical Info" },
      { src: "markaz elamal/elamal-screenshot (10).jpg", alt: "Doctor Search & Filters" },
      { src: "markaz elamal/elamal-screenshot (11).jpg", alt: "Notifications & Alerts" },
      { src: "markaz elamal/elamal-screenshot (12).jpg", alt: "Prescription View" },
      { src: "markaz elamal/elamal-screenshot (13).jpg", alt: "App Settings & Theme" },
      { src: "markaz elamal/elamal-screenshot (14).jpg", alt: "Onboarding Experience" }
    ]
  },
  {
    id: "bookly",
    title: "Bookly App",
    category: "api",
    categoryLabel: "Books & Reader",
    description: "An elegant book discovery and reading application built using MVVM pattern. Integrated RESTful Google Books APIs with Dio HTTP client and Flutter BLoC for efficient reactive state management.",
    github: "https://github.com/YossefAhmed9/bookly.git",
    demo: "",
    tags: ["Flutter", "MVVM Pattern", "Flutter BLoC", "RESTful API", "Dio", "Freezed / JSON"],
    featured: true,
    screenshots: [
      { src: "bookly/img (1).jpg", alt: "Bookly Home & Bestsellers" },
      { src: "bookly/img (2).jpg", alt: "Book Details & Preview" },
      { src: "bookly/img (3).jpg", alt: "Search & Genre Filtering" }
    ]
  },
  {
    id: "al-amir",
    title: "Al Amir Academy",
    category: "elearning",
    categoryLabel: "E-Learning Platform",
    description: "An educational mobile application built for Al-Azhar university students. Features video lecture access security, quiz tracking, Firebase Authentication, Firestore cloud storage, and BLoC architecture.",
    github: "https://github.com/YossefAhmed9/Todo-App.git",
    demo: "",
    tags: ["Flutter", "Firebase Auth", "Firestore", "BLoC Pattern", "E-Learning", "Secure Video"],
    featured: true,
    screenshots: [
      { src: "alamir/img (1).jpg", alt: "Al Amir Home & Courses" },
      { src: "alamir/img (2).jpg", alt: "Course Details & Lectures" },
      { src: "alamir/img (3).jpg", alt: "Student Dashboard & Profile" }
    ]
  },
  {
    id: "store-app",
    title: "Store App",
    category: "ecommerce",
    categoryLabel: "E-Commerce Shopping",
    description: "A feature-packed mobile e-commerce application with product catalogs, shopping cart state management, checkout workflow, Dio API integration, and user authorization via Firebase.",
    github: "https://github.com/YossefAhmed9/Mentor-Academy-training_store-app.git",
    demo: "",
    tags: ["Flutter", "E-Commerce", "Firebase Auth", "Dio", "BLoC", "Cart Management"],
    featured: false,
    screenshots: [
      { src: "store-screenshot.png", alt: "Store App Products Showcase" }
    ]
  },
  {
    id: "chat-app",
    title: "Chat App",
    category: "realtime",
    categoryLabel: "Real-Time Messaging",
    description: "A real-time instant messaging application powered by Firebase Auth and Cloud Firestore. Supports instant messaging, live chat rooms, user presence, and smooth responsive animations.",
    github: "https://github.com/YossefAhmed9/Chat-app.git",
    demo: "",
    tags: ["Flutter", "Firebase Firestore", "Firebase Auth", "Real-Time Chat", "Cloud Sync"],
    featured: false,
    screenshots: [
      { src: "chat-screenshot.png", alt: "Chat App Real-Time Messaging View" }
    ]
  }
];
