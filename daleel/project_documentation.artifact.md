# Daleel Reporter - Full Technical Documentation

## 1. Executive Summary
**Daleel Reporter** is a high-performance, modular news application built with Flutter. It follows **Clean Architecture** principles to ensure scalability, maintainability, and testability. The app features real-time news updates, multi-language support (10+ languages), AI-powered chat integration, ad serving, and a highly customizable theme system with dynamic dark/light mode transitions.

---

## 2. Tech Stack & Core Dependencies
- **Framework**: Flutter (SDK >=3.0.0 <4.0.0)
- **State Management**: `flutter_bloc` (Cubit implementation)
- **Network**: `dio` (v5.4.1), `retrofit` (v4.4.1)
- **Local Database**: `sqflite` (v2.4.2)
- **Persistent Settings**: `shared_preferences`
- **UI/UX**: `nav_bar`, `appbar_animated`, `device_preview`, `smooth_page_indicator`, `circle_flags`
- **Native Integration**: `flutter_native_splash`, `flutter_launcher_icons`

---

## 3. Architecture Overview
The project is structured into three main layers:

### 3.1 Data Layer (`lib/features/[feature]/data`)
- **DataSources**: Remote (API calls via `ApiClient`) and Local (SQLite via `sqflite`).
- **Models (DTOs)**: Data transfer objects with JSON serialization (using `json_serializable` and `retrofit`).
- **Repositories Impl**: Concrete implementations of domain repositories, handling data orchestration between remote and local sources.

### 3.2 Domain Layer (`lib/features/[feature]/domain`)
- **Entities**: Simple POJOs representing the core business data.
- **Repositories (Abstract)**: Interfaces defining the contract for data operations.
- **UseCases**: Fine-grained classes containing specific business logic (e.g., `GetArticles`, `Login`).

### 3.3 Presentation Layer (`lib/features/[feature]/presentation`)
- **Cubits/Blocs**: State management logic.
- **Pages**: Top-level UI components (Screens).
- **Widgets**: Reusable UI components specific to the feature.

---

## 4. Core Layer Analysis

### 4.1 Network Infrastructure (`lib/core/network`)
- **`EndPoints`**: Centralized registry of all API routes (Ads, Articles, Auth, AI Chat, etc.).
- **`DioHelper`**: Initializes `Dio` with base options (timeout 45s), headers, and interceptors. It also handles SSL certificate validation for production.
- **`ApiClient`**: A high-level client that abstracts Dio calls into typed Future methods. It includes "smart fallback" logic (e.g., trying `externalNews` if `articles` fails).
- **Interceptors**: `InterceptorsWrapper` adds the current language code (`lang`) to every request header.

### 4.2 Localization System (`lib/core/localization`)
- Supports: Arabic, German, English, Spanish, Persian, French, Russian, Turkish, Urdu, and Chinese.
- **`LocaleCubit`**: Manages the app's current locale state.
- **`LanguageSwitcher`**: UI component for switching languages.
- **`.arb` files**: Source of truth for translations located in `lib/l10n`.

### 4.3 Theme & UI Engine (`lib/core/theme`)
- **Dynamic Theming**: Supports `ThemeMode.light`, `ThemeMode.dark`, and `ThemeMode.system`.
- **`ThemeRevealService`**: A sophisticated service that captures the screen state and performs a "Circular Reveal" animation when switching themes.
- **`AppColors`**: Centralized color palette for both light and dark modes.

### 4.4 Utilities (`lib/core/util`)
- **`Logger`**: A custom wrapper around `debugPrint` that automatically suppresses all logs in production (`kReleaseMode` check).

---

## 5. Feature Deep-Dive

### 5.1 News Feature
- **Data Flow**: `NewsRepositoryImpl` fetches data from `NewsRemoteDataSource` (API) or `NewsLocalDataSource` (SQLite).
- **Persistence**: Articles can be "saved" to a local database (`daleel_news.db`) with a `saved_articles` table.
- **Search**: Unified search endpoint with smart fallback.
- **AI Chat**: Integrated via `AiChatCubit`, allowing users to interact with an AI model.

### 5.2 Auth Feature
- **Workflow**: Supports Login, Registration, and Profile management.
- **Security**: Uses JWT tokens (Authorization: Bearer) managed in the network layer.

### 5.3 Onboarding
- A multi-step introductory flow stored in `SharedPreferences` to ensure it only appears on the first launch.

---

## 6. Full Application Flow

1. **Initialization (`main.dart`)**:
    - Ensures `WidgetsFlutterBinding` is initialized.
    - Sets up `ThemeRevealService`.
    - Initializes `SharedPreferencesHelper` and `DioHelper`.
    - Injects all Repositories and UseCases into the widget tree via `MultiRepositoryProvider`.
    - Starts the `ThemeCubit`, `LocaleCubit`, `AuthCubit`, and `SavedArticlesCubit`.
2. **Splash Phase (`SplashPage`)**:
    - Displays native splash (controlled by `flutter_native_splash`).
    - Transitions to Flutter splash where `SplashCubit` starts a timer.
    - Checks `SharedPreferences` for onboarding status.
3. **Core Navigation**:
    - If first time -> `OnboardingPage`.
    - Else -> `ShellPage` (Main container with `DaleelBottomNav`).
    - `ShellPage` manages the navigation between Home, Explore, Saved, and Profile tabs.

---

## 7. Platform Specifics

### 7.1 Android
- **Native Splash**: Customized with `#0F172A` for dark mode and `#FFFFFF` for light mode.
- **Adaptive Icons**: Implementation of dynamic backgrounds using `@color/ic_launcher_background` defined in `values` and `values-night`.
- **Permissions**: Configured for Internet, Network State, and Storage access in `AndroidManifest.xml`.

### 7.2 iOS
- **Info.plist**: Configured for status bar visibility and network queries.
- **Launch Images**: Storyboard-based splash screen with light/dark support.

---

## 9. File-by-File Technical Summary

### 9.1 Root Files
- **`lib/main.dart`**: Entry point. Orchestrates async initialization (DI, Prefs, Network) and runs the root widget.
- **`lib/daleel_app.dart`**: Root widget. Configures `MaterialApp`, localization delegates, and global themes.

### 9.2 Core Layer (`lib/core/`)
- **`daleel_globals.dart`**: Global state and helper methods (e.g., `resolveName` for multi-lang strings).
- **`constants/app_colors.dart`**: Final constant definitions for the entire app's color palette.
- **`localization/locale_cubit.dart`**: Reactive state management for the current app language.
- **`network/remote/dio_helper.dart`**: Low-level Dio wrapper with custom interceptors for `lang` header.
- **`network/api_client.dart`**: High-level API orchestration, mapping responses to DTOs.
- **`theme/theme_reveal_service.dart`**: Implementation of the custom screen transition for theme switching.

### 9.3 News Feature (`lib/features/news/`)
- **`data/datasources/news_local_data_source.dart`**: SQLite implementation using `sqflite`. Manages the `saved_articles` table.
- **`data/models/article_list_dto.dart`**: Data model for articles in lists, includes JSON parsing logic.
- **`domain/entities/article.dart`**: The core business object for a news article, used throughout the UI.
- **`presentation/cubit/explore/explore_cubit.dart`**: Complex state logic for the Explore screen (Sections, Tags, Search, Country filtering).
- **`presentation/pages/home/home_page.dart`**: The primary dashboard showing the news feed and advertisements.

### 9.4 Auth Feature (`lib/features/auth/`)
- **`data/repositories/auth_repository_impl.dart`**: Handles token-based authentication and profile persistence.
- **`presentation/cubit/auth_cubit.dart`**: Manages user authentication status (authenticated, unauthenticated, loading).

---

## 10. Technical Implementation Details (Line-Level Highlights)

- **Language Interceptor (`dio_helper.dart`)**:
  ```dart
  options.headers['lang'] = DaleelGlobals.currentLanguageCode;
  ```
  *Ensures every API call is automatically localized based on the user's current selection.*

- **Theme Reveal (`theme_reveal_service.dart`)**:
  *Uses `RenderRepaintBoundary` to capture a screenshot of the current UI, which is then used as a background layer while the new theme is "revealed" via a circular clipper.*

- **SQLite Search Decodability (`news_local_data_source.dart`)**:
  ```dart
  title: _tryDecode(map['title']),
  ```
  *Handles the complexity of storing multi-language JSON maps as strings in SQLite and safely decoding them back into objects.*
