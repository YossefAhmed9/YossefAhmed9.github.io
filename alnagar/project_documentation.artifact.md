# Mr. Alnagar Project Documentation

## 1. Project Overview
**Mr. Alnagar** is a professional Flutter-based educational mobile application tailored for student management and online learning. It facilitates course enrollment, lesson tracking, video playback with progress synchronization, online quizzes, and comprehensive student performance statistics. The application is localized in Arabic and follows a feature-driven development approach.

## 2. Technical Stack
### Core Frameworks
- **Framework**: Flutter (SDK ^3.7.2)
- **State Management**: `flutter_bloc` (Cubit architecture)
- **Networking**: `dio` (with interceptors and custom helpers)
- **Local Storage**: `shared_preferences` (encapsulated in `CacheHelper`)
- **Backend Infrastructure**: Firebase (Auth, Cloud Firestore, Cloud Messaging, Analytics)

### Key Dependencies & Utilities
- **UI/UX**: `flutter_screenutil` (Responsive design), `smooth_page_indicator`, `google_nav_bar`, `flutter_animate`, `font_awesome_flutter`.
- **Media**: `youtube_player_flutter` (Embedded video playback), `flutter_svg`, `cached_network_image`.
- **Security**: `screen_protector` (Screenshot/recording prevention).
- **System**: `device_info_plus` (Device identification for login security), `connectivity_plus`, `url_launcher`.
- **Visualization**: `fl_chart` (Performance tracking charts).

---

## 3. Project Architecture
The project is organized into two primary layers to ensure scalability and maintainability.

### 3.1 Core Layer (`lib/core/`)
The foundational layer containing shared logic and infrastructure.

- **`network/`**:
    - `remote/dio_helper.dart`: Centralized networking logic using the Dio package. Supports JSON and FormData requests, with automated header management (Authorization tokens, language).
    - `remote/api_endPoints.dart`: Abstract class `EndPoints` containing all backend URI strings.
    - `local/shared_prefrence.dart`: `CacheHelper` class providing a simplified interface for persistent key-value storage.
    - `local/cashe_keys.dart`: Constant keys for `SharedPreferences` to prevent typos (e.g., `token`, `loginDone`, `categoryId`).
- **`utils/`**:
    - `app_colors.dart`: Defines primary, secondary, and background colors.
    - `text_styles.dart`: Predefined typography using the **Cairo** font family.
    - `app_loaders.dart`: Custom loading animations (e.g., `AppLoaderHourglass`, `AppLoaderInkDrop`).
- **`cubits/`**: Global state management controllers.
    - `AuthCubit`: Handles login, registration, OTP verification, and Google Sign-In.
    - `HomeCubit`: Manages the main dashboard data and bottom navigation.
    - `LessonsCubit`: Logic for lesson lists, video playback progress, and quiz/homework interactions.
    - `ProfileCubit`: User profile updates, statistics, and course progress tracking.

### 3.2 Features Layer (`lib/features/`)
Module-based organization where each directory represents a complete user journey.

- `splash/`: Handles app initialization and forced updates via `in_app_update`.
- `authentication/`: Full auth flow including Login, Registration, and Forgot Password (OTP).
- `home_screen/`: Dashboard with featured courses, leaderboard, and company info.
- `lessons_view/`: Central hub for lessons, categorized into "Book Now", "Subscriptions", and "One-Time Lessons".
- `courses_view/`: Course details and reservation system.
- `profile_view/`: User settings, detailed performance stats, and completed courses.
- `notification_view/`: List of push notifications.

---

## 4. Key Workflows & Implementation Details

### 4.1 Authentication & Security
- **Secure Login**: The app captures device details (`device_id`, `device_name`) during login to bind sessions to specific hardware.
- **Content Protection**: The `screen_protector` package is used globally to prevent screenshots and screen recordings of educational content.
- **Session Management**: JWT tokens are cached and automatically included in subsequent API requests via `DioHelper`.

### 4.2 Video Learning System
- **Embedded Player**: Uses `youtube_player_flutter` for optimized video delivery.
- **Progress Sync**: A `Timer` in the `LessonVideoScreen` tracks actual watch time. Upon closing the video, the app syncs the `last_watched_second` and `watch_seconds` with the backend to ensure progress is saved across devices.
- **One-Time Access**: Students can access specific lessons using generated codes via the `access_class` endpoint.

### 4.3 Evaluation & Performance
- **Quizzes & Homework**: Multi-step submission process (`start` -> `submit` -> `results`). Answers are sent as a JSON object to the backend.
- **Leaderboard**: A dynamic filtering system allows students to see top performers across different levels, specific lessons, or individual quizzes.
- **Statistics**: Visualized using `fl_chart`, showing success rates and performance comparisons relative to the student's history.

### 4.4 Global Connectivity Handling
- **`InternetAwareWrapper`**: A custom widget that wraps the entire app (in `main.dart`). It monitors connectivity and status codes from Google. If internet is lost, it displays a non-dismissible "No Internet" overlay and provides a retry mechanism.

---

## 5. Main API Endpoints Summary
| Feature | Endpoint Key | Method | Description |
| :--- | :--- | :--- | :--- |
| **Auth** | `login`, `register` | POST | User onboarding and session start. |
| **Home** | `home` | GET | Initial dashboard payload (sliders, FAQs, categories). |
| **Lessons** | `all_classes`, `access_class` | GET/POST | Managing one-time classes and code entry. |
| **Videos** | `videos/{id}/watch` | POST | Syncing watch duration and last second. |
| **Quizzes** | `quizzes/{id}/start`, `student-quizzes/{id}/submit` | GET/POST | Handling exam lifecycle. |
| **Profile** | `profile-info`, `stats` | GET | Fetching user details and performance data. |
| **Books** | `books`, `books/order` | GET/POST | Digital/Physical book management and ordering. |

---

## 6. Directory Structure Overview
```text
lib/
├── core/                   # Infrastructure & Utilities
│   ├── cubits/             # Business logic controllers
│   ├── models/             # Data models
│   ├── network/            # Remote (Dio) & Local (SharedPrefs)
│   ├── utils/              # UI constants & Text styles
│   └── widgets/            # Shared UI components
├── features/               # Functional modules
│   ├── authentication/     # Login/Register screens
│   ├── courses_view/       # Course browsing & booking
│   ├── home_screen/        # Main dashboard logic
│   ├── lessons_view/       # Video & Quiz views
│   ├── profile_view/       # User profile & Stats
│   └── splash/             # Initial landing logic
├── main.dart               # Entry point & App initialization
└── firebase_options.dart   # Firebase configuration
```

## 7. Operational Guidelines
- **Adding Features**: Create a new directory in `features/` and a corresponding Cubit in `core/cubits/` if global state is needed.
- **Networking**: Always use `DioHelper` and define endpoints in `EndPoints`.
- **UI Consistency**: Use `TextStyles` and `AppColors` for all design elements to maintain theme consistency.
- **Responsive Scaling**: Wrap dimensions in `.h`, `.w`, or `.sp` using `flutter_screenutil`.
