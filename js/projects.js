/**
 * Portfolio Projects Data
 * type: "production" → real client work (top billing)
 * type: "side"       → personal builds, tutorials, practice projects
 */

const projectsData = [
  // ── PRODUCTION APPS ─────────────────────────────────────────────────────────
  {
    id: "el-amal",
    title: "El-Amal Medical App",
    type: "production",
    category: "medical",
    categoryLabel: "Healthcare & Booking",
    client: "El-Amal Medical Center",
    description: "A comprehensive medical booking & healthcare platform built for doctors and patients. Features over 20 custom app screens including doctor search, ratings, schedule management, and instant booking.",
    github: "https://github.com/YossefAhmed9/El-Amal-Center",
    demo: "",
    tags: ["Flutter", "Dart", "REST API", "State Management", "Medical UI", "Clean Architecture"],
    featured: true,
    details: {
      overview: "Markaz El-Amal (صيدلية الأمل) is a Flutter-based mobile application for a medical center and pharmacy, providing medicine browsing, category-based search, doctor discovery and booking, pharmacist chat, delivery tracking, and user profile management. Built for Android, iOS, Web, Windows, macOS, and Linux.\n\nTech stack: Flutter BLoC (Cubit) for state management, Dio for networking against a custom REST API (markaz-el-amal.onrender.com), GetIt as a service locator for dependency injection, and Firebase Core for backend integration. JWT tokens are decoded client-side via jwt_decoder. UI uses flutter_svg, font_awesome_flutter, and smooth_page_indicator. Arabic (AR) is the default locale.",
      architecture: "The project is structured into two primary layers:\n\nCore Layer — Centralized shared logic:\n  - API: DioHelper wraps Dio (base URL, Content-Type, Authorization headers), APIConstants holds all endpoint strings.\n  - BLoC: Global Cubits provided at root level — AuthCubit (auth state + navigation), HomeCubit (bottom nav state), OnBoardingCubit (onboarding progress), plus CategoryCubit, BookCubit, ProfileCubit, ChatCubit, PaymentCubit.\n  - Utils: AppConstant (colors + asset paths), Styles (responsive font scaling clamped 80–120% of base size using SizeConfig breakpoints), AppRouter (route generation), DependencyInjection (GetIt registration).\n  - Widgets: Reusable UI components scoped by feature — LoginForm, PasswordFormField, RegisterForm, SearchBar, DoctorCard, DoctorsListView, CategoriesListView.\n\nFeatures Layer — Self-contained modules: authentication_view, register_view, onBoarding_view, home_layout (home_page, category_view, profile_view), chat, payment, and success screens.",
      flow: "1. App Start: main() calls WidgetsFlutterBinding.ensureInitialized(), DioHelper.init() sets up networking, ServicesLocator.init() registers all GetIt dependencies. MultiBlocProvider injects all Cubits. App launches into the OnBoarding screen.\n\n2. Onboarding: A page-view slides through app benefits — Medicines, Delivery, Pharmacist Chat. User taps 'لنبدأ بإنشاء حساب' (Let's create an account) to proceed.\n\n3. Authentication: LoginForm collects credentials, submitted to the REST API via DioHelper. AuthCubit emits success state and navigates to HomeLayout. Registration via RegisterForm follows the same pattern.\n\n4. Main Navigation (HomeLayout): Controlled by HomeCubit, which maps navBarIndex to one of 4 screens:\n   - Home: Search bar, browsable categories, doctor listings.\n   - Categories: Full category browser for pharmacy products.\n   - Medicine (Pills): Medication list with details.\n   - Profile: User account and settings.\n\n5. Error Handling: API failures are caught via a custom Exception class, parsed into a standardized ErrorModel from the backend JSON response, and surfaced via Cubit error states (LoadingState → ErrorState)."
    },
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
    id: "al-amir-new",
    title: "Al Amir Academy",
    type: "production",
    category: "elearning",
    categoryLabel: "E-Learning Platform",
    client: "Al-Azhar University Students",
    version: "redesign",
    description: "A full redesign of the Al Amir Academy app — rebuilt from the ground up with a modern UI, improved UX flows, and a refined visual language. Features secure video lectures, quiz tracking, Firebase Auth, Firestore, and BLoC architecture.",
    github: "https://github.com/YossefAhmed9/Todo-App.git",
    demo: "",
    tags: ["Flutter", "Firebase Auth", "Firestore", "BLoC Pattern", "E-Learning", "Secure Video"],
    featured: true,
    details: {
      overview: "Al Amir Academy is a comprehensive educational Flutter application for students, providing access to courses, secure PDFs, educational videos (free and paid), and a gamified quiz system called Fawazeer. The project follows Clean Architecture principles and is fully modularized by features.\n\nKey packages include flutter_bloc (Cubits), get_it for dependency injection, Firebase Auth/Firestore for backend, Supabase for secure file storage, sqflite for local video limits, and specialized packages like syncfusion_flutter_pdfviewer, youtube_player_flutter, and screen_protector for content security.\n\nSecurity is a first-class concern: screenshots and screen recording are globally disabled, an emulator block prevents running on non-physical devices, and all PDF signed URLs expire after 15 minutes.",
      architecture: "The project is split into three layers following Clean Architecture:\n\nCore Layer — Cross-cutting concerns: centralized DI via get_it (service_locator.dart), DioHelper and CacheHelper for networking, NotificationService (FCM), DatabaseService (SQLite), shared themes/text styles/constants, and a global InternetAwareWrapper widget.\n\nData Layer — Global data sources: LocalDataSource (SharedPreferences + SQLite) and RemoteDataSource (Firebase + Supabase). Global models like VideoModel live here.\n\nFeature Layer — Each feature is self-contained with its own domain (repository interfaces + entities), data (concrete repos + models), and presentation (Cubits + screens). Features include: authentication, courses, user profile, fawazeer, and securePDF.",
      flow: "1. App Start: WidgetsFlutterBinding initializes, then Firebase and Supabase are set up. initServiceLocator() registers all DI, NotificationService starts FCM, and MultiBlocProvider injects all Cubits.\n\n2. Splash Screen: Checks for mandatory in-app updates and existing user session.\n\n3. Onboarding: Shown once to first-time users.\n\n4. Registration: Students pick between University or Primary/Preparatory, data saved to Firebase Auth and Firestore.\n\n5. Home Dashboard:\n   - Menu: Quick access to free videos, quizzes, and Fawazeer.\n   - Subscriptions: Shows activated courses, activation code entry (6-digit standard / 9-digit intensive). Codes are validated and removed from Firestore in a single transaction to prevent reuse.\n   - Question Bank: Course-specific assessment quizzes.\n\n6. Fawazeer (Gamified Quizzes): Three levels (Easy → Normal → Hard). User must pass 9/10 to advance. Completing Hard unlocks an animated prize Spin Wheel. Attempts are tracked per-user per-week in Firestore to prevent abuse.\n\n7. Secure PDF: PDFs fetched from Supabase with signed URLs, cached locally with hash verification to prevent tampering."
    },
    screenshots: [
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٤٢٣٧_YouTube Music.jpg", alt: "Home Screen" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٤٣٠٢.jpg", alt: "Courses List" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٤٣٢٠.jpg", alt: "Lecture View" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٤٨٣٦.jpg", alt: "Student Profile" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٤٩٤١.jpg", alt: "Course Detail" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٥٠١٩.jpg", alt: "Video Player" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٥١٣٩_YouTube Music.jpg", alt: "Auth Screen" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٥٢٥٩.jpg", alt: "Quiz View" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٥٣٣٣.jpg", alt: "Progress Screen" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٥٤٢٦.jpg", alt: "Grades Overview" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٣٥٤٣٥.jpg", alt: "Notifications" },
      { src: "alamir/new/Screenshot_٢٠٢٥١١٢٥-١٤٢٠٠٤.jpg", alt: "Settings" }
    ]
  },
  {
    id: "al-amir-old",
    title: "Al Amir Academy",
    type: "production",
    category: "elearning",
    categoryLabel: "E-Learning Platform",
    client: "Al-Azhar University Students",
    version: "original",
    description: "The original version of Al Amir Academy — the first release built for Al-Azhar university students. Laid the foundation with core features: secure video access, Firebase Auth, Firestore, and BLoC state management.",
    github: "https://github.com/YossefAhmed9/Todo-App.git",
    demo: "",
    tags: ["Flutter", "Firebase Auth", "Firestore", "BLoC Pattern", "E-Learning", "Secure Video"],
    featured: true,
    details: {
      overview: "The original version of Al Amir Academy that laid the foundation for everything that followed. Same core concept — secure video access, course activation, Firebase Auth, Firestore, and BLoC — built when the product was first being shaped around real student needs. The redesigned version is a direct evolution of this codebase.",
      architecture: "Same Clean Architecture foundation as the redesigned version: Core layer (DI, networking, notifications, DB), Data layer (LocalDataSource + RemoteDataSource), and Feature layer (self-contained modules with domain/data/presentation split). The redesign preserved this structure while modernizing the UI layer and expanding feature depth.",
      flow: "Same core user flow as the redesigned version: Splash → Onboarding → Registration (University / Primary) → Home Dashboard (Menu, Subscriptions, Question Bank). Course activation via 6-digit or 9-digit codes validated against Firestore in a single transaction. Fawazeer quiz system with three difficulty levels. Secure PDF access via Supabase signed URLs."
    },
    screenshots: [
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢٠-١٥٣٢٤٢.jpg", alt: "Home Screen" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢٠-١٥٣٢٤٧.jpg", alt: "Courses List" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢٠-١٥٣٣١٠.jpg", alt: "Lecture View" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢١-٢٠٢٠٤٩.jpg", alt: "Student Profile" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢١-٢٠٢٣٢٤.jpg", alt: "Dashboard" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢١-٢٠٢٣٣٤.jpg", alt: "Video Player" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢١-٢٠٣٠٣١.jpg", alt: "Quiz" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢١-٢٠٣٠٤٩.jpg", alt: "Progress" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢١-٢٠٣٠٥٨.jpg", alt: "Grades" },
      { src: "alamir/old/Screenshot_٢٠٢٥٠٣٢١-٢٠٤٣٤٨.jpg", alt: "Settings" }
    ]
  },
  {
    id: "el-nagar",
    title: "El-Nagar English Courses",
    type: "production",
    category: "elearning",
    categoryLabel: "E-Learning Platform",
    client: "Mr. Mohamed El-Nagar",
    description: "A dedicated e-learning mobile application for Mr. Mohamed El-Nagar's English language courses. Provides students with structured video lessons, reviews, and onboarding — built with Flutter, Firebase Auth, Firestore, and BLoC for seamless learning experiences.",
    github: "",
    demo: "",
    tags: ["Flutter", "Firebase Auth", "Firestore", "BLoC Pattern", "E-Learning", "Video Lectures"],
    featured: true,
    details: {
      overview: "Mr. Alnagar is a professional Arabic-localized Flutter educational app for student management and online learning. It covers course enrollment, lesson tracking, embedded video playback with cross-device progress sync, online quizzes with multi-step grading, and detailed student performance statistics visualized with charts.\n\nKey packages: flutter_bloc (Cubit), dio with interceptors, shared_preferences (via CacheHelper), Firebase Auth/Firestore/Messaging/Analytics, youtube_player_flutter, fl_chart for stats, screen_protector for content security, and device_info_plus for device-bound login sessions.",
      architecture: "Two-layer structure:\n\nCore Layer — Centralized networking (DioHelper with automated JWT headers, EndPoints abstract class), CacheHelper for SharedPreferences, predefined AppColors + TextStyles using the Cairo font, custom app loaders, and four global Cubits: AuthCubit (login/register/OTP/Google), HomeCubit (dashboard + nav), LessonsCubit (video progress + quiz interactions), ProfileCubit (stats + course progress).\n\nFeatures Layer — Module-based, each directory is a complete user journey: splash (init + forced updates), authentication (login/register/forgot password), home_screen (dashboard + leaderboard), lessons_view (videos + quizzes), courses_view (booking), profile_view (stats), notification_view.",
      flow: "1. Splash: Initializes the app, checks for forced updates via in_app_update, navigates to auth or home based on cached session.\n\n2. Authentication: Login binds the session to the device (device_id + device_name captured via device_info_plus). JWT token cached and auto-injected into all subsequent API calls. Supports OTP-based Forgot Password.\n\n3. Home Dashboard: Loads featured courses, leaderboard (filterable by level/lesson/quiz), and company info.\n\n4. Lessons & Video Learning: Lessons categorized into Book Now, Subscriptions, and One-Time (code-based). Video player tracks actual watch time via a Timer. On close, syncs last_watched_second and watch_seconds to the backend API.\n\n5. Quizzes & Homework: Multi-step lifecycle — start → answer → submit → results. Answers sent as JSON. Performance visualized as charts against historical data.\n\n6. Global Connectivity: InternetAwareWrapper monitors internet status throughout the app. If lost, a non-dismissible overlay appears with a retry option."
    },
    screenshots: [
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤١١٦_Video Player.jpg", alt: "El-Nagar Onboarding Screen" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤١٢٨_Video Player.jpg", alt: "El-Nagar Welcome Screen" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤١٣٦_Video Player.jpg", alt: "El-Nagar Login & Auth" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤١٤٣_Video Player.jpg", alt: "El-Nagar Course Catalog" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤١٥٠_Video Player.jpg", alt: "El-Nagar Lesson Details" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٢٠١_Video Player.jpg", alt: "El-Nagar Video Player" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٢٣٧_Video Player.jpg", alt: "El-Nagar Teacher Profile" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٣٠٣_Video Player.jpg", alt: "El-Nagar My Courses" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٣٣٤_Video Player.jpg", alt: "El-Nagar Course Progress" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٣٥١_Video Player.jpg", alt: "El-Nagar Lesson Reviews" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٤٠٤_Video Player.jpg", alt: "El-Nagar Quiz Section" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٤١٨_Video Player.jpg", alt: "El-Nagar Schedule & Timetable" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٤٣٨_Video Player.jpg", alt: "El-Nagar Student Dashboard" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٤٤٦_Video Player.jpg", alt: "El-Nagar Notifications" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٤٥٦_Video Player.jpg", alt: "El-Nagar Settings" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٥٢١_Video Player.jpg", alt: "El-Nagar Subject List" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٥٣٣_Video Player.jpg", alt: "El-Nagar Lecture Overview" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٥٤٠_Video Player.jpg", alt: "El-Nagar Chapter Content" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٦٠٤_Video Player.jpg", alt: "El-Nagar Exam Prep" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٦١٧_Video Player.jpg", alt: "El-Nagar Profile & Account" },
      { src: "alnagar/Screenshot_٢٠٢٦٠٨٢٦-١٩٤٦٢٩_Video Player.jpg", alt: "El-Nagar App Home Feed" }
    ]
  },
  {
    id: "daleel-reporter",
    title: "Daleel Reporter",
    type: "production",
    category: "news",
    categoryLabel: "News & Media",
    client: "Daleel Reporter",
    description: "\"Your compass for the news\" — a polished news aggregation platform featuring curated article feeds, category-based browsing (Technology, Health, Sports, Entertainment), multi-language support, bookmarking, and real-time notifications. Built with Flutter and a REST API news backend.",
    github: "",
    demo: "",
    tags: ["Flutter", "REST API", "Dio", "BLoC Pattern", "News Feed", "Multi-Language", "Bookmarks"],
    featured: true,
    details: {
      overview: "Daleel Reporter is a high-performance, modular news application built with Flutter following Clean Architecture. It features real-time news updates, multi-language support for 10+ languages (Arabic, English, German, Spanish, French, Russian, Turkish, Persian, Urdu, Chinese), AI-powered chat integration, ad serving, and a sophisticated circular-reveal theme transition system with full dark/light mode support.\n\nTech stack: flutter_bloc (Cubits), dio v5.4.1 + retrofit v4.4.1 for networking, sqflite for saved articles, shared_preferences for settings, and specialized UI packages (nav_bar, appbar_animated, circle_flags, smooth_page_indicator).",
      architecture: "Clean Architecture split into three layers per feature:\n\nData Layer — Remote datasources (API via ApiClient + Dio) and Local datasources (SQLite via sqflite, saved_articles table). DTOs with json_serializable + retrofit. Repository implementations orchestrate between remote and local.\n\nDomain Layer — Pure Dart entities, abstract repository interfaces, and fine-grained UseCases (e.g., GetArticles, Login).\n\nPresentation Layer — Cubits/Blocs for state, Pages (top-level screens), and feature-specific reusable Widgets.\n\nCore Layer — DioHelper (45s timeout, SSL handling, lang interceptor that auto-injects language code into every request), ApiClient with smart fallback logic (tries externalNews if articles fails), LocaleCubit + .arb translation files, ThemeRevealService (circular reveal animation using RenderRepaintBoundary), and a production Logger that suppresses all debug output in release builds.",
      flow: "1. Initialization (main.dart): WidgetsFlutterBinding + ThemeRevealService setup → SharedPreferencesHelper + DioHelper init → MultiRepositoryProvider injects all repos/use cases → ThemeCubit, LocaleCubit, AuthCubit, SavedArticlesCubit started.\n\n2. Splash Phase: Native splash (flutter_native_splash) transitions to Flutter splash. SplashCubit runs a timer while checking onboarding status in SharedPreferences.\n\n3. Navigation Decision:\n   - First launch → OnboardingPage (multi-step intro, stored in SharedPrefs to never show again).\n   - Returning user → ShellPage (main container with DaleelBottomNav: Home, Explore, Saved, Profile).\n\n4. News Feed: NewsRepositoryImpl fetches from remote API or falls back to local SQLite. Articles can be bookmarked to the saved_articles table.\n\n5. Explore: ExploreCubit handles complex state — sections, tags, search, and country filtering — all in a single unified screen.\n\n6. Theme Switching: ThemeRevealService captures a screenshot of the current UI using RenderRepaintBoundary, places it as a background layer, then animates the new theme appearing via a circular clip expanding from the tap origin."
    },
    screenshots: [
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٣٩٥٩_Video Player.jpg", alt: "Daleel Reporter Splash Screen" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٠١٥_Video Player.jpg", alt: "Daleel Home & Featured News" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٠٤٧_Video Player.jpg", alt: "Daleel Latest News Feed" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤١٠٠_Video Player.jpg", alt: "Daleel Article Detail View" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤١١٠_Video Player.jpg", alt: "Daleel Category Browsing" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤١٢٣_Video Player.jpg", alt: "Daleel Explore by Topic" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٢٠٨_Video Player.jpg", alt: "Daleel Search Articles" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٢٢٦_Video Player.jpg", alt: "Daleel Bookmarks Screen" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٢٣٤_Video Player.jpg", alt: "Daleel Notifications" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٢٥٩_Video Player.jpg", alt: "Daleel Language Settings" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٣١٦_Video Player.jpg", alt: "Daleel User Profile" },
      { src: "daleel/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٣٢٧_Video Player.jpg", alt: "Daleel Dark Mode View" }
    ]
  },

  // ── SIDE PROJECTS & LEARNING ─────────────────────────────────────────────────
  {
    id: "yunova",
    title: "Yunova Medical Admin",
    type: "side",
    category: "medical",
    categoryLabel: "Healthcare & Admin",
    description: "A comprehensive clinic management dashboard built for medical administrators. Features real-time prescription tracking, doctor management, delivery order analytics, revenue reports, and multi-role access — all powered by Flutter with clean BLoC architecture and Firebase Firestore.",
    github: "",
    demo: "",
    tags: ["Flutter", "Firebase Firestore", "BLoC Pattern", "Admin Dashboard", "Medical", "Analytics"],
    featured: false,
    details: {
      overview: "",
      architecture: "",
      flow: ""
    },
    screenshots: [
      { src: "yunova/Screenshot_٢٠٢٦٠٨١٩-١٣١٦١٣.jpg", alt: "Yunova Analytics Dashboard" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨١٩-١٣١٦٢١.jpg", alt: "Yunova Orders Status Chart" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٣٥١_Video Player.jpg", alt: "Yunova Admin Home Panel" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٤٠١_Video Player.jpg", alt: "Yunova Prescription Feed" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٤١٢_Video Player.jpg", alt: "Yunova Doctor Management" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٤٢٢_Video Player.jpg", alt: "Yunova Doctor Leaderboard" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٤٣٤_Video Player.jpg", alt: "Yunova Revenue Reports" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٨٤٥_Video Player.jpg", alt: "Yunova Delivery Tracking" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٨٥١_Video Player.jpg", alt: "Yunova Delivery Orders List" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٩٠٦_Video Player.jpg", alt: "Yunova Order Details" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٩٢٥_Video Player.jpg", alt: "Yunova Stats Overview" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٤٩٤٣_Video Player.jpg", alt: "Yunova Notifications" },
      { src: "yunova/Screenshot_٢٠٢٦٠٨٢٦-١٦٥٠١٠_Video Player.jpg", alt: "Yunova Settings & Profile" }
    ]
  },
  {
    id: "bookly",
    title: "Bookly App",
    type: "side",
    category: "api",
    categoryLabel: "Books & Reader",
    description: "An elegant book discovery and reading application built using MVVM pattern. Integrated RESTful Google Books APIs with Dio HTTP client and Flutter BLoC for efficient reactive state management.",
    github: "https://github.com/YossefAhmed9/bookly.git",
    demo: "",
    tags: ["Flutter", "MVVM Pattern", "Flutter BLoC", "RESTful API", "Dio", "Freezed / JSON"],
    featured: false,
    screenshots: [
      { src: "bookly/img (1).jpg", alt: "Bookly Home & Bestsellers" },
      { src: "bookly/img (2).jpg", alt: "Book Details & Preview" },
      { src: "bookly/img (3).jpg", alt: "Search & Genre Filtering" }
    ]
  },
  {
    id: "store-app",
    title: "Store App",
    type: "side",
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
    type: "side",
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

// ── TECH STACK DATA ────────────────────────────────────────────────────────────
const techStack = [
  { name: "Flutter", icon: "🐦", level: 90, color: "#54c5f8", category: "Core" },
  { name: "Dart", icon: "🎯", level: 88, color: "#0175c2", category: "Core" },
  { name: "Firebase", icon: "🔥", level: 82, color: "#ffca28", category: "Backend" },
  { name: "BLoC / Cubit", icon: "⚡", level: 85, color: "#00f5ff", category: "State Mgmt" },
  { name: "REST API / Dio", icon: "🌐", level: 80, color: "#00f5a0", category: "Networking" },
  { name: "Clean Architecture", icon: "🏛️", level: 78, color: "#ff007f", category: "Architecture" },
  { name: "Git & GitHub", icon: "🐙", level: 85, color: "#f0f6fc", category: "Tools" },
  { name: "Figma / UI Design", icon: "🎨", level: 70, color: "#a259ff", category: "Design" },
];
