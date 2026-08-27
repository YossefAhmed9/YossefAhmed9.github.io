# Markaz Elamal - Project Technical Documentation

## 1. Project Overview
**Name:** markaz_elamal (صيدلية الأمل)
**Description:** A Flutter-based mobile application for a pharmacy, providing services like medicine browsing, category-based search, doctor booking (implied), and user profile management.
**Platform:** Multi-platform support (Android, iOS, Web, Windows, macOS, Linux).

---

## 2. Technology Stack
- **Framework:** Flutter (SDK: >=3.4.4 <4.0.0)
- **Language:** Dart
- **State Management:** Flutter BLoC (Cubit)
- **Networking:** Dio
- **Dependency Injection:** GetIt (Services Locator pattern)
- **Local Utilities:**
  - `flutter_svg` for SVG icons.
  - `font_awesome_flutter` for FA icons.
  - `smooth_page_indicator` for onboarding.
  - `jwt_decoder` for handling JWT tokens.
  - `equatable` for value equality in states.
  - `device_preview` for debugging UI across different devices.
- **Backend/API:** Firebase Core (integrated) and a custom REST API (`https://markaz-el-amal.onrender.com/`).

---

## 3. Directory Structure
```text
lib/
├── core/                   # Shared logic and utilities
│   ├── api/                # Network configuration (Dio)
│   ├── bloc/               # Global/Shared Cubits
│   ├── error/              # Error handling and exception models
│   ├── utils/              # Constants, Themes, Router, DI
│   └── widgets/            # Reusable UI components
├── features/               # Feature-specific modules
│   ├── authentication_view # Login screen
│   ├── register_view       # Registration screen
│   ├── onBoarding_view     # Onboarding slides
│   ├── home_layout         # Main layout with bottom navigation
│   │   ├── home_page       # Home dashboard
│   │   ├── category_view   # Category browsing
│   │   └── profile_view    # User profile
│   └── ...                 # Other features (chat, success, etc.)
├── main.dart               # Entry point
└── firebase_options.dart   # Firebase configuration
```

---

## 4. Detailed Component Analysis

### 4.1. Core Layer
#### API (`core/api/`)
- **DioHelper**: Wraps Dio for HTTP requests (GET, POST, PUT, DELETE).
  - Base URL: `https://markaz-el-amal.onrender.com/`.
  - Configures common headers like `Content-Type` and `Authorization`.
- **APIConstants**: Holds API endpoints (e.g., `login`, `register`).

#### BLoC (`core/bloc/`)
The project utilizes a centralized BLoC/Cubit management system, where most business logic resides in global cubits provided at the top level in `main.dart`.
- **AuthCubit**: Handles navigation after authentication and state transitions.
- **HomeCubit**: Manages the Bottom Navigation Bar state and screen switching.
- **OnBoardingCubit**: Tracks onboarding progress.
- **Other Cubits**: `CategoryCubit`, `BookCubit`, `ProfileCubit`, `ChatCubit`, `PaymentCubit`.

#### Utils (`core/utils/`)
- **AppConstant**: Centralized color and asset path definitions (Primary: `#FFFFFF`, Default: `#336EA6`).
- **Styles**: Provides responsive text styles using a custom scaling logic (`getResponsiveFontSize`).
- **AppRouter**: Handles static route generation (currently minimal).
- **DependencyInjection**: Uses `GetIt` for service registration (currently basic).
- **SizeConfig**: Helper for responsive design breakpoints.

#### Widgets (`core/widgets/`)
Reusable UI components divided by feature context:
- **Login Widgets**: `LoginForm`, `Sign-in Button`, `PasswordFormField`, `Forgot Password Bottom Sheet`.
- **Register Widgets**: `RegisterForm`, `NameFormField`.
- **Home Widgets**: `SearchBar`, `DoctorCard`, `DoctorsListView`, `CategoriesListView`.

### 4.2. Features Layer
#### OnBoarding View
- **OnBoardingScreen**: A page-view based introduction showing app benefits (Medicines, Delivery, pharmacist Chat).
- **OnBoardingModel**: Data structure for slide content.

#### Authentication & Registration
- **Authentication**: Contains the login flow, utilizing `LoginForm` and `NoAccount` widgets.
- **RegisterView**: Contains the registration flow using `RegisterForm`.

#### Home Layout
The main shell of the application after login.
- **Bottom Navigation**: Links to 4 main sections:
  1. **Home**: Dashboard with search, categories, and doctor lists.
  2. **Categories**: Browsable list of pharmacy categories.
  3. **Medicine (Pills)**: List of available medications.
  4. **Profile**: User details and settings.

---

## 5. Technical Flows

### 5.1. App Startup
1. `main()` is called.
2. `WidgetsFlutterBinding.ensureInitialized()` ensures Flutter environment is ready.
3. `DioHelper.init()` initializes the network client.
4. `ServicesLocator.init()` (GetIt) is called.
5. `HospitalApp` is launched with `DevicePreview` for debugging.
6. `MultiBlocProvider` initializes and provides all global Cubits.
7. The app opens `OnBoarding` screen as the home route.

### 5.2. Authentication Flow
1. User navigates through OnBoarding.
2. Clicks "لنبدأ بإنشاء حساب" (Let's start creating an account) -> Navigates to `Authentication`.
3. In `LoginForm`, user enters credentials.
4. `AuthCubit` handles the logic (navigation to `HomeLayout` upon success).

### 5.3. Main Navigation
- Controlled by `HomeCubit`.
- `HomeLayout` listens to `HomeCubit` states.
- Changing the `navBarIndex` updates the `body` of the `Scaffold` using `cubit.BottomNavBarscreens`.

---

## 6. Implementation Details

### 6.1. Responsive Design
The app uses a custom font scaling mechanism in `core/utils/styles.dart`.
- **Scale Factor**: Calculated based on screen width vs. base widths (400 for phone, 1000 for tablet, 1920 for desktop).
- **Clamping**: Font sizes are clamped between 80% and 120% of their base size to maintain readability.

### 6.2. Error Handling
- **Exception Class**: Custom exception handling for API failures.
- **ErrorModel**: Standardized JSON structure for parsing error responses from the backend.

### 6.3. API Integration Pattern
- Uses `Dio` via `DioHelper`.
- Requests typically return a `Future<Response>`.
- States are emitted via Cubits (e.g., `LoadingState`, `DoneState`, `ErrorState`).

---

## 7. Assets & Resources
- **Fonts**: `Peralta-Regular.ttf`, `Poppins-Regular.ttf`.
- **Images**: Located in `assets/images/`.
- **Native Splash**: Configured via `flutter_native_splash` (White background with logo).

---

## 8. Development Notes
- The project is configured with `flutter_lints` for code quality.
- `DevicePreview` is enabled in debug mode for responsive testing.
- Arabic (AR) is set as the default locale in `MaterialApp`.
