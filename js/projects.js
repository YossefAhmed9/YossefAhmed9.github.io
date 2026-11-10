/**
 * Portfolio Projects Data
 * type: "production" → real client work (top billing)
 * type: "side"       → personal builds, tutorials, practice projects
 */

const projectsData = [
  // ── PRODUCTION APPS ─────────────────────────────────────────────────────────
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
  {
    id: "daleel-shop",
    title: "Daleel E-Shop",
    type: "production",
    category: "ecommerce",
    categoryLabel: "AI E-Commerce Ecosystem",
    client: "Daleel",
    description: "A production-grade, enterprise mobile commerce ecosystem powered by a multi-modal AI Shopping Assistant. Features conversational voice dialogue with read-aloud TTS, computer vision image analysis, automated outfit coordination, side-by-side product comparisons, dynamic multi-currency conversion, and 3DS payment integration — built with Clean Architecture, ChangeNotifier controllers, and 114 automated unit & widget tests.",
    github: "https://github.com/YossefAhmed9/Daleel-e-shop.git",
    demo: "",
    tags: [
      "Flutter 3.41",
      "Dart 3.7",
      "Clean Architecture",
      "ChangeNotifier",
      "AI Voice Dialogue",
      "TTS Read-Aloud",
      "Vision AI",
      "Multi-Currency",
      "3DS Payment Gateway",
      "114 Tests Passing",
      "Bilingual AR/EN"
    ],
    featured: true,
    details: {
      overview: "Daleel E-Shop (دليل شوب) is a production-grade, enterprise-ready mobile commerce platform built with Flutter and Dart. Going beyond traditional static catalog apps, Daleel integrates a multi-modal AI Shopping Assistant that enables users to discover, analyze, and purchase products through natural voice dialogue, computer vision image analysis, automated outfit coordination, and synthesized review intelligence.\n\nBuilt with a strict Clean Architecture (Domain-Driven Design) approach, the platform features 114 automated unit and widget tests (100% green), 0 static analyzer issues, full bilingual localization (native Arabic RTL and English LTR), a real-time multi-currency conversion engine, and a complete order management and self-service returns lifecycle.\n\nKey Capabilities:\n• Conversational Voice Search with Read-Aloud TTS: Bidirectional conversational loop using STT and flutter_tts with automated language detection (ar-SA / en-US), markdown/emoji sanitization, and continuous 'Speak Again' dialog flows.\n• Neural Visual Search: Real-time image recognition parsing heterogeneous AI payloads (nested maps, lists, JSON-in-text) to retrieve exact and visually complementary catalog items.\n• AI Stylist & Curated Bundles: Context-aware outfit coordination ('Complete The Look') and workspace bundles ('Home Office Setup') with strict category boundaries to prevent fallback pollution.\n• AI Product Opinion & Review Synthesis: Synthesizes hundreds of customer reviews into a one-sentence Verdict, categorized Pros & Cons, and ideal buyer persona ('Best For').\n• Smart Side-by-Side Comparison: Evaluates multiple products concurrently across price, specifications, pros, and cons, concluding with an algorithmic 'AI Pick'.\n• Enterprise Commerce Reliability: Server-synced cart, dynamic promo codes, tokenized card payments, 3D-Secure (3DS) OTP validation, visual order tracking steppers, and self-service photo-evidence returns.",
      architecture: "Engineered under Clean Architecture and Domain-Driven Design (DDD) with strict SOLID principles:\n\nDomain Layer (Core Business Rules):\n• Pure Dart entities (Product, Order, ReturnRequest, UserAuth, ChatMessage) completely decoupled from Flutter UI and third-party packages.\n• Abstract repository contracts defining data operations independently of storage or networking mechanisms.\n• Granular business validation, price calculation helpers, and domain use cases.\n\nData Layer:\n• Remote Data Sources executing HTTP calls via DioHelper with automated JWT authentication interceptors, token refresh, dynamic base URLs, and timeout guards.\n• Serialization Models (DTOs) with defensive fromJson deserializers, fallback guards, and toEntity() mappers.\n• Concrete Repository implementations orchestrating local caching strategies, network fallback mechanisms, and exception transformations.\n\nPresentation Layer:\n• Declarative Flutter UI following atomic design and modular ChangeNotifier / ValueNotifier controllers — zero business logic in the UI layer.\n• Reactive view states (Initial, Loading, Loaded, Error) with graceful degradation so auxiliary AI queries execute asynchronously without blocking screen rendering.\n• Hand-crafted custom painter robot avatar (DaleelRobotAvatar) with responsive eye blinks, thruster glows, and waving animations, plus a smart scroll-aware AI FAB.\n\nCore Infrastructure & Engineering Highlights:\n• ErrorFormatter: Intercepts low-level SocketException, DioException, and HTTP status codes to produce localized, user-friendly messages without leaking raw stack traces.\n• Multi-Currency Engine: Real-time dynamic exchange rate controller supporting SAR, EGP, USD, AED, EUR, KWD, and QAR with offline persistence.\n• Headless Platform Channel Mocking: Protected TTS invocations with safe exception handling to run 114 automated unit and widget tests in headless CI runners without MissingPluginException crashes.\n• AiProductExtractor: Adaptive parsing utility extracting products from free-form LLM payloads across diverse data formats.",
      flow: "1. App Bootstrap & Regional Localization:\n   WidgetsFlutterBinding initializes dependency injection, restores cached session tokens, applies saved language (Arabic RTL or English LTR), and configures base currency (SAR, EGP, USD, etc.).\n\n2. Interactive Onboarding & Authentication:\n   New users are welcomed by the animated Daleel Robot Avatar explaining AI capabilities. Secure JWT authentication supports login, registration with input validation, password reset, and session expiry checks.\n\n3. Multimodal Discovery & AI Studio:\n   - Voice Mode: Shoppers tap the microphone to speak naturally in Arabic or English; Daleel transcribes the query, searches the catalog, and vocalizes the result aloud using synthesized speech with a continuous conversation loop.\n   - Visual Search: Users capture photos via camera or gallery; the Vision AI detects item attributes (category, color, silhouette) and surfaces matching products.\n   - Conversational AI Assistant: Interactive chat interface with quick action cards (Search, Deals, Tracking, Visual Search).\n\n4. Catalog Exploration, Wishlist & Side-by-Side Comparison:\n   Users explore categorized collections and save items with custom tags (To Buy, For Comparison, Gifts). Selecting items opens the Side-by-Side Comparison Tool, displaying specifications, availability, price-to-value ratios, and Daleel's recommended AI Pick.\n\n5. Cart, Dynamic Promos & Savings Discovery:\n   Real-time inventory quantities update on the server; the cart displays automated savings detection ('Daleel found savings') and instantaneous promo coupon code validation.\n\n6. Multi-Method Checkout & 3DS Banking Security:\n   Accordion checkout flow verifies shipping address and payment method (Visa/Mastercard, Mada, Apple Pay, Saved Tokenized Cards, or Cash on Delivery). High-security card transactions launch an in-app WebView for 3D-Secure (3DS) OTP authentication.\n\n7. Lifecycle Tracking & Self-Service Returns:\n   Real-time visual stepper tracks order stages (Placed → Confirmed → Shipped → Delivered) with live push notifications. If needed, customers can cancel pending orders with one tap or initiate photo-evidence return requests directly through the self-service returns portal."
    },
    screenshots: [
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٠١٠_Video Player.jpg", alt: "Daleel E-Shop Onboarding & Animated AI Robot Avatar" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٠٣٥_Video Player.jpg", alt: "Secure Login & User Authentication" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٠٤٢_Video Player.jpg", alt: "User Registration & Account Creation" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣١١٦_Video Player.jpg", alt: "Home Feed, Multimodal AI Search & Curated Recommendations" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣١٤٠_Video Player.jpg", alt: "Explore Categories & Department Navigation" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٥٤٣.jpg", alt: "Daleel AI Assistant Conversational Interface" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٦٤٩.jpg", alt: "AI Visual Search & Smart Image Analysis with TTS Voice Output" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٢٣٠_Video Player.jpg", alt: "Wishlist & Saved Items with Smart Filter Chips" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٢٤٦_Video Player.jpg", alt: "Side-by-Side Product Comparison & AI Selection" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٤٣٦.jpg", alt: "Shopping Cart & Real-Time Coupon Validation (Dark Mode)" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٤٥٧.jpg", alt: "Multi-Step Checkout & Payment Methods (Accordion View)" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٣٤١_Video Player.jpg", alt: "Add Credit Card with Real-Time Preview & 3DS Verification" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٥٠٥.jpg", alt: "Payment Status & Order Confirmation" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٥٢٤.jpg", alt: "Order Details & Live Shipment Tracking" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٣٢٤_Video Player.jpg", alt: "Order History & Status Tracking" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٤١٣.jpg", alt: "Real-Time Push Notifications & Order Alerts" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٤٢٢.jpg", alt: "Dynamic Multi-Currency Engine & Exchange Rates" },
      { src: "daleel e-shop/Screenshot_٢٠٢٦١١١٠-٢٣٣٣١٤_Video Player.jpg", alt: "User Profile & Account Management Dashboard" }
    ]
  },
  {
    id: "yunova",
    title: "Yunova",
    type: "production",
    category: "medical",
    categoryLabel: "SaaS · Healthcare Platform",
    client: "Yunova",
    description: "A full-scale SaaS healthcare platform connecting doctors and pharmacies through three dedicated Flutter applications — a Doctor App, a Pharmacy App, and an Admin Dashboard — all sharing a single Firebase backend. Built to serve as the backbone for the first year of operations, with a migration roadmap toward a custom RESTful API capable of handling hundreds of thousands of users.",
    github: "",
    demo: "",
    tags: ["Flutter", "SaaS", "Firebase Firestore", "Firebase Auth", "BLoC Pattern", "Admin Dashboard", "Doctor App", "Pharmacy App", "Multi-App Architecture", "REST API Roadmap"],
    featured: true,
    details: {
      overview: "Yunova is a SaaS platform designed to bridge the gap between doctors and pharmacies. The ecosystem is made up of three interconnected Flutter applications, each tailored to a specific role:\n\n1. Doctor App — Enables doctors to manage patient prescriptions digitally, view pharmacy fulfillment status in real time, and track delivery outcomes.\n\n2. Pharmacy App — Allows pharmacists to receive and process prescriptions sent by doctors, manage medication inventory, assign delivery orders, and report revenue metrics.\n\n3. Admin Dashboard — A comprehensive control panel for platform administrators to oversee the entire network: doctor registrations, pharmacy onboarding, prescription flows, delivery tracking, revenue analytics, and system health.\n\nAll three apps are connected to a single shared Firebase project (Firestore + Firebase Auth + Firebase Cloud Messaging), which powers real-time data sync across the entire platform. This Firebase-first approach was chosen deliberately to accelerate development and validate the product in its first operational year.\n\nThe long-term architecture roadmap includes migrating to a custom-built RESTful API designed to handle hundreds of thousands of concurrent users — with Firebase serving as the proven foundation during the early growth phase.",
      architecture: "Shared Firebase Project — The single source of truth for all three apps:\n  - Firestore: Real-time collections for prescriptions, orders, doctors, pharmacies, and delivery records.\n  - Firebase Auth: Role-based authentication (doctor / pharmacist / admin) with secure session management.\n  - Firebase Cloud Messaging (FCM): Push notifications across all three apps for prescription updates, order assignments, and delivery confirmations.\n\nDoctor App Architecture:\n  - BLoC (Cubit) for prescription submission, patient management, and order tracking states.\n  - Firestore listeners for live status updates on sent prescriptions.\n\nPharmacy App Architecture:\n  - BLoC for incoming prescription queue, inventory management, and delivery assignment states.\n  - Firestore real-time streams to surface new prescriptions the moment a doctor submits them.\n\nAdmin Dashboard Architecture:\n  - Cubits for analytics, doctor/pharmacy management, revenue reporting, and delivery monitoring.\n  - fl_chart for data visualization (order status distributions, revenue trends, delivery performance).\n\nAPI Roadmap:\n  - Year 1: Firebase-backed architecture — rapid iteration, proven reliability.\n  - Year 2+: Migration to a custom RESTful API (Node.js / NestJS or similar) designed for horizontal scale — targeting hundreds of thousands of active users with JWT-based auth, rate limiting, and database sharding.",
      flow: "1. Doctor Flow:\n   - Doctor logs in via Firebase Auth → opens the Doctor App dashboard.\n   - Creates a prescription for a patient → prescription document written to Firestore.\n   - Assigns the prescription to a linked pharmacy → pharmacy receives a real-time FCM notification.\n   - Tracks the prescription status (Received → Prepared → Out for Delivery → Delivered) in real time.\n\n2. Pharmacy Flow:\n   - Pharmacist logs in → Pharmacy App displays live prescription queue (Firestore stream).\n   - Reviews prescription details, prepares medication, marks order as Ready.\n   - Assigns a delivery agent and tracks delivery progress.\n   - Generates revenue reports and views performance analytics in-app.\n\n3. Admin Flow:\n   - Admin logs into the Dashboard → sees platform-wide KPIs: total prescriptions, active doctors, pharmacies, delivery success rate, revenue.\n   - Manages doctor and pharmacy registrations, approves new onboarding requests.\n   - Views leaderboard rankings by doctor prescription volume and pharmacy fulfillment rate.\n   - Monitors delivery orders with full status tracking and exception handling.\n   - Exports analytics for business review."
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

  // ── SIDE PROJECTS & LEARNING ─────────────────────────────────────────────────
  {
    id: "el-amal",
    title: "El-Amal Medical App",
    type: "side",
    category: "medical",
    categoryLabel: "Healthcare & Booking",
    client: "El-Amal Medical Center",
    description: "A comprehensive medical booking & healthcare platform built for doctors and patients. Features over 20 custom app screens including doctor search, ratings, schedule management, and instant booking.",
    github: "https://github.com/YossefAhmed9/El-Amal-Center",
    demo: "",
    tags: ["Flutter", "Dart", "REST API", "State Management", "Medical UI", "Clean Architecture"],
    featured: false,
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

// ── PACKAGES DATA ─────────────────────────────────────────────────────────────
// category: "state" | "networking" | "firebase" | "ui" | "storage" | "security" | "media" | "utils"
const packagesData = [
  // ── State Management ──────────────────────────────────────────────────────
  {
    name: "flutter_bloc",
    pub: "https://pub.dev/packages/flutter_bloc",
    category: "state",
    categoryLabel: "State Management",
    description: "Widgets for BLoC & Cubit state management. Used for all reactive UI state across every project.",
    usedIn: ["El-Amal Medical App", "Al Amir Academy", "El-Nagar English Courses", "Daleel Reporter", "Yunova", "Bookly App", "Store App"],
  },
  {
    name: "bloc",
    pub: "https://pub.dev/packages/bloc",
    category: "state",
    categoryLabel: "State Management",
    description: "Core BLoC library — the underlying state machine powering all Cubit instances.",
    usedIn: ["El-Amal Medical App", "Al Amir Academy", "El-Nagar English Courses", "Daleel Reporter", "Yunova", "Bookly App", "Store App"],
  },

  // ── Networking ────────────────────────────────────────────────────────────
  {
    name: "dio",
    pub: "https://pub.dev/packages/dio",
    category: "networking",
    categoryLabel: "Networking",
    description: "Powerful HTTP client with interceptors, request cancellation, form data, and custom adapters.",
    usedIn: ["El-Amal Medical App", "El-Nagar English Courses", "Daleel Reporter", "Daleel E-Shop", "Bookly App", "Store App"],
  },
  {
    name: "retrofit",
    pub: "https://pub.dev/packages/retrofit",
    category: "networking",
    categoryLabel: "Networking",
    description: "Type-safe HTTP client generator built on top of Dio. Used for structured API clients with json_serializable.",
    usedIn: ["Daleel Reporter"],
  },
  {
    name: "json_serializable",
    pub: "https://pub.dev/packages/json_serializable",
    category: "networking",
    categoryLabel: "Networking",
    description: "Code generation for JSON serialization/deserialization of Dart model classes.",
    usedIn: ["Daleel Reporter"],
  },
  {
    name: "freezed",
    pub: "https://pub.dev/packages/freezed",
    category: "networking",
    categoryLabel: "Networking",
    description: "Code generation for immutable classes — used with json_serializable for sealed state models.",
    usedIn: ["Bookly App"],
  },

  // ── Firebase ──────────────────────────────────────────────────────────────
  {
    name: "firebase_core",
    pub: "https://pub.dev/packages/firebase_core",
    category: "firebase",
    categoryLabel: "Firebase",
    description: "Required base package for Firebase initialization across all Firebase-integrated projects.",
    usedIn: ["El-Amal Medical App", "Al Amir Academy", "El-Nagar English Courses", "Daleel Reporter", "Yunova", "Store App", "Chat App"],
  },
  {
    name: "firebase_auth",
    pub: "https://pub.dev/packages/firebase_auth",
    category: "firebase",
    categoryLabel: "Firebase",
    description: "Firebase Authentication — login, registration, JWT session management, and Google sign-in.",
    usedIn: ["Al Amir Academy", "El-Nagar English Courses", "Daleel Reporter", "Yunova", "Store App", "Chat App"],
  },
  {
    name: "cloud_firestore",
    pub: "https://pub.dev/packages/cloud_firestore",
    category: "firebase",
    categoryLabel: "Firebase",
    description: "Real-time NoSQL database. Used for live data sync, prescription flows, course codes, and quiz data.",
    usedIn: ["Al Amir Academy", "El-Nagar English Courses", "Yunova", "Chat App"],
  },
  {
    name: "firebase_messaging",
    pub: "https://pub.dev/packages/firebase_messaging",
    category: "firebase",
    categoryLabel: "Firebase",
    description: "Firebase Cloud Messaging (FCM) for push notifications across all three Yunova apps and others.",
    usedIn: ["Al Amir Academy", "El-Nagar English Courses", "Yunova"],
  },
  {
    name: "firebase_analytics",
    pub: "https://pub.dev/packages/firebase_analytics",
    category: "firebase",
    categoryLabel: "Firebase",
    description: "Firebase Analytics for tracking user behavior and app events.",
    usedIn: ["El-Nagar English Courses"],
  },

  // ── Storage ───────────────────────────────────────────────────────────────
  {
    name: "shared_preferences",
    pub: "https://pub.dev/packages/shared_preferences",
    category: "storage",
    categoryLabel: "Storage",
    description: "Persistent key-value storage for caching tokens, settings, and onboarding flags.",
    usedIn: ["El-Amal Medical App", "Al Amir Academy", "El-Nagar English Courses", "Daleel Reporter", "Daleel E-Shop"],
  },
  {
    name: "sqflite",
    pub: "https://pub.dev/packages/sqflite",
    category: "storage",
    categoryLabel: "Storage",
    description: "SQLite plugin for Flutter. Used for local article caching and video watch-limit tracking.",
    usedIn: ["Al Amir Academy", "Daleel Reporter"],
  },
  {
    name: "supabase_flutter",
    pub: "https://pub.dev/packages/supabase_flutter",
    category: "storage",
    categoryLabel: "Storage",
    description: "Supabase client for Flutter. Used for secure PDF storage with expiring signed URLs.",
    usedIn: ["Al Amir Academy"],
  },

  // ── Dependency Injection ──────────────────────────────────────────────────
  {
    name: "get_it",
    pub: "https://pub.dev/packages/get_it",
    category: "utils",
    categoryLabel: "Dependency Injection",
    description: "Service locator for dependency injection — registers and resolves all Cubits, repos, and helpers.",
    usedIn: ["El-Amal Medical App", "Al Amir Academy", "El-Nagar English Courses", "Daleel Reporter"],
  },
  {
    name: "jwt_decoder",
    pub: "https://pub.dev/packages/jwt_decoder",
    category: "utils",
    categoryLabel: "Auth Utilities",
    description: "Decodes JWT tokens client-side to extract user claims and expiry info.",
    usedIn: ["El-Amal Medical App"],
  },

  // ── Security ──────────────────────────────────────────────────────────────
  {
    name: "screen_protector",
    pub: "https://pub.dev/packages/screen_protector",
    category: "security",
    categoryLabel: "Security",
    description: "Prevents screenshots and screen recording on iOS & Android for content protection.",
    usedIn: ["Al Amir Academy", "El-Nagar English Courses"],
  },
  {
    name: "device_info_plus",
    pub: "https://pub.dev/packages/device_info_plus",
    category: "security",
    categoryLabel: "Security",
    description: "Retrieves device identifiers for device-bound login sessions and emulator detection.",
    usedIn: ["Al Amir Academy", "El-Nagar English Courses"],
  },

  // ── Media & UI ────────────────────────────────────────────────────────────
  {
    name: "youtube_player_flutter",
    pub: "https://pub.dev/packages/youtube_player_flutter",
    category: "media",
    categoryLabel: "Media",
    description: "Embedded YouTube player with full playback controls for video lectures.",
    usedIn: ["Al Amir Academy", "El-Nagar English Courses"],
  },
  {
    name: "syncfusion_flutter_pdfviewer",
    pub: "https://pub.dev/packages/syncfusion_flutter_pdfviewer",
    category: "media",
    categoryLabel: "Media",
    description: "Feature-rich PDF viewer supporting signed URL rendering and scroll tracking.",
    usedIn: ["Al Amir Academy"],
  },
  {
    name: "fl_chart",
    pub: "https://pub.dev/packages/fl_chart",
    category: "ui",
    categoryLabel: "UI",
    description: "Beautiful, animated charts for revenue, quiz performance, and delivery analytics.",
    usedIn: ["El-Nagar English Courses", "Yunova"],
  },
  {
    name: "flutter_svg",
    pub: "https://pub.dev/packages/flutter_svg",
    category: "ui",
    categoryLabel: "UI",
    description: "Renders SVG assets and icons natively in Flutter.",
    usedIn: ["El-Amal Medical App", "Al Amir Academy"],
  },
  {
    name: "font_awesome_flutter",
    pub: "https://pub.dev/packages/font_awesome_flutter",
    category: "ui",
    categoryLabel: "UI",
    description: "Font Awesome icon pack for Flutter — thousands of icons as widgets.",
    usedIn: ["El-Amal Medical App"],
  },
  {
    name: "smooth_page_indicator",
    pub: "https://pub.dev/packages/smooth_page_indicator",
    category: "ui",
    categoryLabel: "UI",
    description: "Animated page indicators for onboarding and carousel screens.",
    usedIn: ["El-Amal Medical App", "Daleel Reporter"],
  },
  {
    name: "circle_flags",
    pub: "https://pub.dev/packages/circle_flags",
    category: "ui",
    categoryLabel: "UI",
    description: "Circular country flag widgets — used in multi-language news browsing.",
    usedIn: ["Daleel Reporter"],
  },
  {
    name: "cached_network_image",
    pub: "https://pub.dev/packages/cached_network_image",
    category: "ui",
    categoryLabel: "UI",
    description: "Caches remote images locally for smooth, offline-resilient loading.",
    usedIn: ["El-Nagar English Courses", "Daleel Reporter", "Daleel E-Shop"],
  },
  {
    name: "shimmer",
    pub: "https://pub.dev/packages/shimmer",
    category: "ui",
    categoryLabel: "UI",
    description: "Skeleton loading shimmer animations for content placeholders while data loads.",
    usedIn: ["El-Nagar English Courses", "Daleel Reporter", "Daleel E-Shop"],
  },

  // ── AI & Speech Synthesis ──────────────────────────────────────────────────
  {
    name: "flutter_tts",
    pub: "https://pub.dev/packages/flutter_tts",
    category: "media",
    categoryLabel: "Media & AI",
    description: "Text-to-speech synthesis plugin for Flutter. Powers Daleel E-Shop's vocal response engine with automated Arabic & English language detection and sanitization.",
    usedIn: ["Daleel E-Shop"],
  },
  {
    name: "speech_to_text",
    pub: "https://pub.dev/packages/speech_to_text",
    category: "media",
    categoryLabel: "Media & AI",
    description: "Speech recognition library for Flutter. Powers hands-free natural language voice search and conversational shopping dialogue.",
    usedIn: ["Daleel E-Shop"],
  },
  {
    name: "image_picker",
    pub: "https://pub.dev/packages/image_picker",
    category: "media",
    categoryLabel: "Media",
    description: "Plugin for capturing camera photos and selecting gallery images for AI-powered Visual Search.",
    usedIn: ["Daleel E-Shop"],
  },
  {
    name: "webview_flutter",
    pub: "https://pub.dev/packages/webview_flutter",
    category: "utils",
    categoryLabel: "Web & Security",
    description: "Embeds web views into Flutter. Handles 3D-Secure (3DS) banking verification redirects and OTP callback intercepts during checkout.",
    usedIn: ["Daleel E-Shop"],
  },

  // ── Utilities ─────────────────────────────────────────────────────────────
  {
    name: "in_app_update",
    pub: "https://pub.dev/packages/in_app_update",
    category: "utils",
    categoryLabel: "Utilities",
    description: "Triggers Google Play in-app update flows — flexible and immediate update types.",
    usedIn: ["Al Amir Academy", "El-Nagar English Courses"],
  },
  {
    name: "connectivity_plus",
    pub: "https://pub.dev/packages/connectivity_plus",
    category: "utils",
    categoryLabel: "Utilities",
    description: "Monitors network connectivity changes. Powers the InternetAwareWrapper overlay.",
    usedIn: ["El-Nagar English Courses", "Daleel Reporter"],
  },
  {
    name: "flutter_native_splash",
    pub: "https://pub.dev/packages/flutter_native_splash",
    category: "utils",
    categoryLabel: "Utilities",
    description: "Generates native splash screens for Android & iOS from a single config.",
    usedIn: ["Daleel Reporter", "El-Nagar English Courses"],
  },
  {
    name: "intl",
    pub: "https://pub.dev/packages/intl",
    category: "utils",
    categoryLabel: "Utilities",
    description: "Internationalization and localization — date formatting, pluralization, and .arb translation files.",
    usedIn: ["Daleel Reporter", "Daleel E-Shop", "El-Nagar English Courses"],
  },
];
