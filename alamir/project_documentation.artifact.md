# Al Amir Academy - Full Project Documentation

## Project Overview
Al Amir Academy is a comprehensive educational Flutter application designed for students. It provides access to courses, secure PDFs, educational videos (free and paid), and a gamified quiz system (Fawazeer). The project follows **Clean Architecture** principles and is modularized by features.

---

## 1. Technical Stack & Dependencies

### Core Framework
- **Flutter**: ^3.x
- **Dart**: ^3.9.2

### State Management
- **flutter_bloc**: Used for managing application states and business logic via Cubits.

### Dependency Injection
- **get_it**: Service locator for managing singletons and factories (repositories, cubits, services).

### Backend Services
- **Firebase Core/Auth/Firestore**: Authentication, user data storage, and app configuration.
- **Firebase Messaging/Cloud Functions**: Push notifications and background handling.
- **Supabase**: Used for secure file storage (PDFs) and Postgres database.

### Networking
- **dio**: HTTP client for API calls and file downloads.

### Local Storage
- **sqflite**: Local SQLite database for persistent user data and video limits.
- **shared_preferences**: Key-value storage for app settings (themes, onboarding status).

### Specialized Packages
- **syncfusion_flutter_pdfviewer**: High-performance PDF viewing.
- **youtube_player_flutter**: Integrated YouTube playback.
- **screen_protector**: Prevents screenshots and recording for content security.
- **connectivity_plus**: Real-time network status monitoring.
- **in_app_update**: Ensures students are running the latest app version.
- **smooth_page_indicator**: UI feedback for onboarding/swiping.
- **equatable**: Simplifies object comparison in Bloc states.

---

## 2. Project Architecture

The project is organized into three primary layers following Clean Architecture:

### Core Layer (`lib/core/`)
Contains cross-cutting concerns used across the entire app.
- **DI (`di/`)**: Centralized dependency registration in `service_locator.dart`.
- **Network (`network/`)**: `DioHelper` and `CacheHelper` for remote/local communication.
- **Services (`services/`)**:
    - `NotificationService`: Handles FCM and local notification channels.
    - `DatabaseService`: Initializes and manages the SQLite database.
- **Utils (`utils/`)**: Themes, text styles, constants, and common loaders.
- **Widgets (`widgets/`)**: Global components like `InternetAwareWrapper`.

### Data Layer (`lib/data/`)
Handles data retrieval and persistence.
- **Datasources**:
    - `LocalDataSource`: Interaction with SharedPreferences and SQLite.
    - `RemoteDataSource`: Interaction with Firebase and Supabase.
- **Models**: Global data models like `VideoModel`.

### Feature Layer (`lib/features/`)
Each feature is encapsulated in its own directory with internal layers:
- **Domain**: Repository interfaces and entities (business logic).
- **Data**: Concrete repository implementations and feature-specific models.
- **Presentation**: Cubits for state management and UI screens/widgets.

---

## 3. Core Logic & Flow

### Application Initialization (`main.dart`)
1.  `WidgetsFlutterBinding.ensureInitialized()` is called.
2.  Firebase and Supabase are initialized.
3.  `initServiceLocator()` registers all dependencies.
4.  `NotificationService.initialize()` sets up messaging.
5.  Global error handling is configured with a custom `ErrorScreen`.
6.  `MultiBlocProvider` injects all feature Cubits into the widget tree.

### User Flow
1.  **Splash Screen**: Checks for mandatory updates and existing user data.
2.  **Onboarding**: Shown to first-time users.
3.  **Registration**:
    - Students choose between "University" or "Primary/Preparatory".
    - Data is saved to Firebase Auth and Firestore.
4.  **Home Dashboard**:
    - **Menu**: Quick access to free videos, quizzes, and "Fawazeer".
    - **Subscriptions**: Shows activated courses and activation code entry.
    - **Question Bank**: Course-specific assessment quizzes.

---

## 4. Feature Details

### Feature: Fawazeer (`lib/features/fawazeer/`)
A gamified quiz system with three levels (Easy, Normal, Hard).
- **Flow**: User must pass 9/10 questions in a level to unlock the next.
- **Firestore**: Tracks attempts per week per user for fraud prevention.
- **Spin Wheel**: Successfully completing the "Hard" level grants a prize via an animated wheel.

### Feature: Secure PDF (`lib/features/securePDF/`)
Provides encrypted access to study materials.
- **Logic**: PDFs are fetched from Supabase using signed URLs.
- **Security**: Files are cached locally with hash verification (`.hash` files) to prevent manual modification.

### Feature: Courses & Activation (`lib/features/courses/`)
Manages access to paid educational content.
- **Activation**: Users enter a 6-digit (standard) or 9-digit (intensive) code.
- **Transaction**: The code is validated and removed from the Firestore 'codes' collection in a single transaction to prevent reuse.
- **Limits**: Video playback limits are tracked in the local SQLite database.

---

## 5. Security Measures
- **Screen Protector**: Screenshots and recording are disabled globally via `ScreenProtector.preventScreenshotOn()`.
- **Emulator Block**: `AppCubit` contains `BlockEmulator()` to ensure the app runs on physical devices, reducing reverse engineering risks.
- **Content Expiry**: Supabase signed URLs for PDFs expire after 15 minutes.

---

## 6. Directory Structure Summary

```text
lib/
├── core/
│   ├── bloc/          # Legacy global cubits
│   ├── di/            # Dependency injection
│   ├── network/       # Local and remote helpers
│   ├── services/      # DB and Notification services
│   └── utils/         # Styles, themes, constants
├── data/
│   └── datasources/   # Global data sources
├── features/
│   ├── authentication/ # Registration and login
│   ├── courses/        # Course logic and models
│   ├── user/           # Profile and account status
│   ├── fawazeer/       # Gamified quiz system
│   ├── securePDF/      # Encrypted document handler
│   └── ...            # Other UI-specific features
├── main.dart          # Entry point
└── firebase_options.dart # Firebase configuration
```

---

## 7. Developer Guidelines
- **Adding Features**: Create a new directory in `features/` with `domain`, `data`, and `presentation` subfolders.
- **State Management**: Use `BlocProvider` to scope Cubits to the relevant view.
- **DI**: Register new services or repositories in `core/di/service_locator.dart`.
- **Styling**: Always use `TextStyles.dart` and `themes.dart` to maintain UI consistency.
