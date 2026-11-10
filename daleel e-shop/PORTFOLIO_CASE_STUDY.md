# 🛍️ Daleel E-Shop — Intelligent AI-Driven E-Commerce Ecosystem
### *Engineering Portfolio Case Study & Architecture Documentation*

[![Flutter](https://img.shields.io/badge/Flutter-3.41.7-02569B?logo=flutter&style=for-the-badge)](https://flutter.dev)
[![Dart](https://img.shields.io/badge/Dart-3.7.0-0175C2?logo=dart&style=for-the-badge)](https://dart.dev)
[![Architecture](https://img.shields.io/badge/Architecture-Clean%20Architecture%20%7C%20SOLID-teal?style=for-the-badge)](#system-architecture)
[![Testing](https://img.shields.io/badge/Testing-114%20Tests%20Passing-brightgreen?style=for-the-badge)](#quality-assurance--testing-strategy)
[![Localization](https://img.shields.io/badge/Localization-Arabic%20(RTL)%20%7C%20English%20(LTR)-orange?style=for-the-badge)](#bilingual--native-rtl-design)
[![GitHub](https://img.shields.io/badge/Repository-Daleel--e--shop-black?logo=github&style=for-the-badge)](https://github.com/YossefAhmed9/Daleel-e-shop.git)

---

## 📌 Executive Summary

**Daleel E-Shop (دليل شوب)** is a production-grade, enterprise-ready mobile commerce platform built with **Flutter** and **Dart**. Going beyond traditional static catalog apps, Daleel integrates a multi-modal **AI Shopping Assistant** that enables users to discover, analyze, and purchase products through natural voice dialogue, computer vision image analysis, automated outfit coordination, and synthesized review intelligence.

Built with a strict **Clean Architecture (Domain-Driven Design)** approach, the project features **114 automated unit and widget tests**, 0 static analyzer issues, full bilingual localization (Arabic RTL and English LTR), a multi-currency conversion engine, and a complete order management and returns lifecycle.

### 🌟 Project Snapshot
| Dimension | Specification |
| :--- | :--- |
| **Role** | Mobile Software Engineer / Flutter Architect |
| **Platform** | Android & iOS (Cross-Platform Flutter SDK) |
| **Architecture** | Clean Architecture (Domain, Data, Presentation) + SOLID |
| **State Management** | Modular Controllers with `ChangeNotifier` & `ValueNotifier` |
| **Testing** | 114 Automated Unit & Widget Tests (100% Green) |
| **Static Analysis** | 0 Analyzer Errors / Strict Linting |
| **Localization** | Native Arabic (RTL) & English (LTR) with dynamic runtime switching |
| **Codebase Repo** | [https://github.com/YossefAhmed9/Daleel-e-shop.git](https://github.com/YossefAhmed9/Daleel-e-shop.git) |

---

## 🎯 The Problem & Strategic Solution

### The Problem
Traditional e-commerce applications suffer from three primary friction points:
1. **Passive Search & High Discovery Burden:** Keyword-based searching often fails when users don't know the exact product name, model number, or technical jargon.
2. **Review Fatigue:** Reading dozens of mixed customer reviews to evaluate product quality is time-consuming and cognitively overwhelming.
3. **Rigid Experience:** Outdated apps do not support modern multi-modal user interactions (voice queries, photo matching, conversational follow-ups) or regional currency realities.

### The Solution
Daleel transforms shopping into an active, intelligent personal assistant experience:
- **Natural Voice & Conversational Assistant:** Users can speak their requirements naturally and have Daleel answer aloud in fluent Arabic or English.
- **Vision-Based Search:** Snap a photo of any outfit, gadget, or furniture piece to retrieve visually matching inventory.
- **AI Stylist & Curated Bundles:** Contextually builds coordinated outfits ("Complete The Look") and curated workspace bundles ("Home Office Setup").
- **Review Synthesis Engine:** Automatically extracts pros, cons, and buyer personas ("Best For") using AI.
- **Enterprise Commerce Reliability:** Production-tested cart, promo codes, card payment tokens, 3DS authentication, OTP validation, order tracking, and a self-service returns portal.

---

## 🏛️ System Architecture

Daleel Shop is engineered using **Clean Architecture** and **Domain-Driven Design (DDD)** principles to enforce separation of concerns, testability, and independence from external UI frameworks or network layers.

```mermaid
graph TD
    subgraph Presentation Layer
        UI[Screens & Custom Widgets]
        Ctrl[Feature Controllers / ChangeNotifier]
    end

    subgraph Domain Layer (Core Business Rules)
        Entities[Domain Entities]
        RepoInterfaces[Repository Interfaces]
        UseCases[Business Validation & Formatting]
    end

    subgraph Data Layer
        RepoImpl[Repository Implementations]
        DataSources[Remote Data Sources]
        DTOs[Models & JSON Mappers]
        Network[Dio Client & Interceptors]
    end

    UI --> Ctrl
    Ctrl --> RepoInterfaces
    Ctrl --> Entities
    RepoImpl ..|> RepoInterfaces
    RepoImpl --> DataSources
    DataSources --> DTOs
    DTOs --> Entities
    DataSources --> Network
```

### Architectural Layers Explained

1. **Presentation Layer (`lib/features/*/presentation/`):**
   - **Screens & Widgets:** Declarative Flutter UI following atomic design.
   - **Controllers:** Dedicated `ChangeNotifier` state containers exposing immutable getters and reactive listeners.
   - **Zero Business Logic in UI:** Widgets only dispatch intents and render view states.

2. **Domain Layer (`lib/features/*/domain/`):**
   - **Entities:** Pure Dart classes representing core business models (`Product`, `Order`, `ReturnRequest`, `UserAuth`).
   - **Repository Contracts:** Abstract interfaces defining data contracts without knowing whether data comes from REST, SQLite, or mock providers.

3. **Data Layer (`lib/features/*/data/`):**
   - **Data Sources:** Direct API communicators via `DioHelper` and `ApiEndpoints`.
   - **Models (DTOs):** Serialization models equipped with robust JSON deserializers (`fromJson`), fallback guards, and entity mappers (`toEntity()`).
   - **Repositories:** Implementations of domain contracts handling error transformation and fallback caching.

4. **Core Infrastructure (`lib/core/`):**
   - **Network Engine:** Centralized Dio client with authentication interceptors, token refresh, dynamic base URLs, and timeout management.
   - **Error Handling:** `ErrorFormatter` converting low-level exceptions (`SocketException`, `DioException`, HTTP 401/404/500) into clear, localized user messages.
   - **Localization:** Static-accessor dictionary with language change notifications and directional layout mirroring.
   - **Currency Engine:** Dynamic real-time exchange rate controller with offline persistence.

---

## 🤖 Deep Dive: Multi-Modal AI Features

```mermaid
flowchart LR
    A[User Input] -->|Spoken Voice| B(Voice Engine - STT)
    A -->|Camera / Image| C(Visual Search - Vision AI)
    A -->|Chat Message| D(AI Assistant Dialogue)

    B --> E{AI Brain}
    C --> E
    D --> E

    E -->|Outfit Matching| F[Complete The Look]
    E -->|Review Analysis| G[Product Opinion Pros/Cons]
    E -->|Spec Breakdown| H[Smart Comparison Pick]
    E -->|Speech Response| I[TTS Vocal Output]
```

### 1. Conversational Voice Search with Read-Aloud TTS
- **Bidirectional Conversational Loop:** Users tap the microphone to speak queries in Arabic or English. The system decodes speech via STT, queries the catalog, and **vocalizes response summaries aloud** using `flutter_tts`.
- **Text-to-Speech Architecture (`TtsService`):**
  - Singleton `ChangeNotifier` wrapping native platform speech synthesis channels.
  - Automatic language detection (`ar-SA` for Arabic text, `en-US` for Latin characters).
  - Sanitization pipeline (`cleanTextForSpeech`) that strips markdown asterisks, raw links, and emojis so synthesized speech sounds natural.
  - Safe asynchronous error guards preventing `MissingPluginException` crashes in headless testing environments.
- **Continuous Conversation:** Added a **"Speak Again" ("تحدث مجدداً")** flow inside the results sheet so users can refine searches without leaving the voice interface.

### 2. Neural Visual Search
- **Image Recognition Pipeline:** Accepts camera snapshots or gallery uploads, verifies file MIME types, and posts images to `/api/ai/analyze-image`.
- **Intelligent Response Extraction (`AiProductExtractor`):** Scans heterogeneous AI payload responses (nested maps, lists, JSON-in-text) to parse related product recommendations alongside descriptive visual descriptions.

### 3. AI Stylist ("Complete The Look") & Curated Bundles ("Home Office Setup")
- **Context-Aware Coordination:** Fetches AI-curated clothing combinations based on product silhouettes, color harmony, and occasion tags.
- **Strict Category Boundaries & Empty State Integrity:**
  - If a product is not fashion/clothes, or if the Clothes category has no products in stock, **the app strictly prevents arbitrary deal fallbacks**.
  - Instead of displaying unrelated electronics, it renders a clean, localized empty state: *"لا توجد منتجات في قسم الملابس حالياً"* ("No products currently available in the Clothes category").
  - The same logic applies to **Home Office Setup**: automatically queries **Office Supplies** and **Home & Kitchen** categories, showing a dedicated workspace empty state if items are unavailable.

### 4. AI Product Opinion & Review Synthesis
- Synthesizes hundreds of customer ratings into:
  - **Verdict:** One-sentence conclusive recommendation.
  - **Pros & Cons:** Categorized bullet points highlighting durability, speed, battery, or fit.
  - **Best For Tag:** Clarifies the ideal user persona (e.g. *"Best for content creators and software developers"*).

### 5. Smart AI Comparison
- Compares multiple products side-by-side across price, specifications, pros, and cons, concluding with an **AI Pick** highlighting the optimal purchase choice.

---

## 💼 Enterprise E-Commerce Capabilities

```text
Browse & Discover ──> AI Opinion & Bundles ──> Cart & Promo Codes ──> 3DS / COD Checkout ──> Live Order Tracking ──> Self-Service Returns
```

### 1. Dynamic Multi-Currency Engine
- Real-time exchange rate calculation supporting **SAR, EGP, USD, AED, EUR, KWD, and QAR**.
- Base rate conversion math with automatic offline cache fallback.
- Contextual formatting helper (`double.toPriceString()`) ensuring consistent formatting with currency symbols across all product cards, detail views, and invoices.

### 2. Cart, Coupon & Wishlist Management
- Server-synced shopping cart supporting real-time inventory quantity increments, decrements, and removals.
- Dynamic coupon and promo code validation endpoint (`/api/Coupons/validate` and `/api/PromoCodes/validate`) with instant discount deductions.
- Multi-selection wishlist with bulk deletions, variant swapping, and instant "Move to Cart" transfers.

### 3. Payment Gateway & Security
- **Multi-Method Support:** Visa/Mastercard credit card processing, Direct Charge, Tokenized Cards, and Cash on Delivery (COD).
- **PCI-DSS Compliant Card Form:** Custom credit card form with real-time brand detection (Visa, Mastercard, Amex), Luhn algorithm validation, and tokenized submission.
- **3D-Secure (3DS) Gateway Integration:** In-app WebKit WebView handling 3DS OTP redirects with automatic callback interceptors.
- **OTP Verification Flow:** Dedicated 6-digit PIN input with resend countdown timers for high-security transactions.

### 4. Order Tracking & Self-Service Returns
- **Visual Order Stepper:** Real-time visual progress stepper (*Placed → Confirmed → Shipped → Delivered*).
- **One-Tap Cancellation:** Immediate order cancellation for pending processing orders with localized confirmation dialogs.
- **Returns Management (`/api/returns`):** Customers can select individual items from delivered orders, upload photo evidence, specify return reasons, and track refund progress.

---

## 🎨 Design System & UX Engineering

Daleel implements a custom **Luxury Minimalist Dark/Light Design System** engineered for high visual contrast, accessibility, and smooth performance:

### Brand Color Palette
```text
┌──────────────────────┬──────────────────────┬──────────────────────┬──────────────────────┐
│  #0A1024 (Midnight)  │  #111A3A (Navy Dark) │  #2A6399 (Ocean Blue)│  #253975 (Brand Navy)│
│  Deep Background     │  Surface / Cards     │  Vibrant Accent / AI │  Primary Action      │
└──────────────────────┴──────────────────────┴──────────────────────┴──────────────────────┘
```

### UX Micro-Interactions & Optimizations
- **Adaptive AI Robot Avatar:** Hand-crafted custom painter avatar (`DaleelRobotAvatar`) featuring responsive eye blinks, thruster glows, and waving animations.
- **Smart Scroll-Aware AI FAB:** The floating AI assistant button automatically reduces opacity when the user scrolls through product catalogs to prevent obstructing content.
- **Glassmorphic Suggestions:** High-contrast frosted card overlays ensuring readability across both dark and light display modes.
- **Non-Blocking Graceful Degradation:** All auxiliary AI queries (opinions, complete-the-look, review eligibility) execute via parallel `Future.wait` calls without blocking initial product rendering.

---

## 🌐 Bilingual & Native RTL Design

Daleel provides first-class support for both **Arabic (RTL)** and **English (LTR)**:
- **Bi-Directional Mirroring:** Icons, chevrons, card alignments, and page transitions flip automatically without layout breaks or text clipping.
- **Zero Raw Unlocalized Leakages:** Technical error codes and backend exception strings are intercepted by `ErrorFormatter` to guarantee that Arabic users never see raw English stack traces.
- **Custom Numerals & Currencies:** Formatted appropriately with localized currency labels (e.g. `ر.س` vs `SAR`, `ج.م` vs `EGP`).

---

## 🧪 Quality Assurance & Testing Strategy

Quality is verified through an extensive automated test suite covering unit tests, widget tests, state machine controllers, and error boundaries.

```text
============================= TEST EXECUTION RESULTS =============================
00:00 +0:  ChatMessage Entity Tests - default construction creates a text message
00:01 +15: ChatController State & Flow - speechToText forwards call to AI datasource
00:02 +21: TtsService.cleanTextForSpeech - strips markdown formatting, urls, emojis
00:04 +35: ChatScreen renders input bar with centered hint and dark mode camera
00:07 +60: Phase 2 - Orders, Coupons & Notifications integration tests
00:10 +80: Phase 4 - Payment Gateway, Webview redirects & Tokenization tests
00:14 +95: Product Variant Loading Indicator Widget hides loading state safely
00:17 +105: Returns & Refunds Models - CreateReturnRequestDto to JSON serialization
00:19 +112: Session Token Expiry - detects expired JWT from exp claim in the past
00:21 +114: All 114 tests passed!
===================================================================================
```

### Testing Pillars
1. **Domain & Data Mappers:** Verifies that all JSON models withstand missing keys, null fields, and unexpected data types without exceptions.
2. **Controller State Transitions:** Tests asynchronous lifecycle flows (loading, loaded, error states) and verifies proper notification triggers.
3. **Headless Channel Mocking:** Safe execution of native platform channels (TTS, Audio, Camera) in headless CI/CD test runners.
4. **Static Code Analysis:** `flutter analyze` runs clean with **0 errors and 0 warnings**.

---

## 🛠️ Technology Stack & Dependencies

| Category | Technology | Usage |
| :--- | :--- | :--- |
| **Framework** | **Flutter 3.41 / Dart 3.7** | Core cross-platform engine |
| **Networking** | **Dio 5.8** | HTTP client, request/response interceptors, auth tokens |
| **State Management** | **ChangeNotifier / ValueNotifier** | Clean reactive controllers without bloated external dependencies |
| **Voice & Speech** | **flutter_tts 4.2 / speech_to_text** | Text-to-speech synthesis & voice recognition |
| **UI Components** | **loading_animation_widget 1.3** | Custom staggered wave loading indicators |
| **Image & Camera** | **image_picker 1.1** | Camera snapshot & photo gallery picker for visual search |
| **Local Storage** | **shared_preferences 2.5** | Secure auth token, currency preferences & language cache |
| **Web Integration** | **webview_flutter 4.10** | 3DS payment gateway authorization webviews |
| **Testing** | **flutter_test** | Unit testing, widget testing, mock data sources |

---

## 💡 Key Engineering Challenges & Solutions

### 1. Robust TTS Platform Channel Execution in Headless Unit Tests
- **Challenge:** Platform channels (`FlutterTts.speak`, `setSpeechRate`) throw unhandled `MissingPluginException` when running under `flutter test` because no native engine host exists in headless test runners.
- **Solution:** Implemented `.catchError((_) {})` wrappers and safe invocation guards within `TtsService`, guaranteeing test isolation while keeping native behavior intact on real devices.

### 2. Extracting Products from Unstructured LLM Payloads
- **Challenge:** The backend image analysis model returns free-form text with product recommendations embedded either as raw text, nested JSON blocks, or structured DTOs depending on the query prompt.
- **Solution:** Engineered `AiProductExtractor`, an adaptive parsing utility that searches response trees for keys (`products`, `items`, `recommendations`, `matches`), falling back to regex query searches against the product catalog if only text descriptions are returned.

### 3. Preventing Fallback Pollution in Niche AI Bundles
- **Challenge:** When users opened "Complete The Look" or "Home Office Setup", the absence of clothing or furniture items in the database previously caused the system to fall back to general deals, mistakenly displaying laptops under "Outfits".
- **Solution:** Implemented category-aware querying that strictly scopes products to matching categories (`fashion`, `office-supplies`, `home-kitchen`). If no matching items exist, the app suppresses unrelated inventory and presents an informative, localized empty state.

---

## 📁 Repository Structure

```text
daleel_shop/
├── lib/
│   ├── core/                        # Cross-cutting foundational services
│   │   ├── constants/               # Brand colors, typography, layout constants
│   │   ├── currency/                # Multi-currency engine & currency controller
│   │   ├── error/                   # Error formatter & exception hierarchies
│   │   ├── localization/            # Bilingual dictionary (AR/EN) & RTL controller
│   │   ├── network/                 # Dio client, API endpoints, interceptors
│   │   ├── routes/                  # Route registry & page transition animations
│   │   ├── services/                # Text-to-speech (TTS) & hardware services
│   │   └── widgets/                 # Reusable UI widgets (Card24, AiBadge, AppThumb)
│   │
│   ├── features/                    # Feature modules (Clean Architecture)
│   │   ├── auth/                    # Authentication, OTP, email confirmation
│   │   ├── cart/                    # Shopping cart management
│   │   ├── chat/                    # AI Chat Assistant & stylist datasources
│   │   ├── checkout/                # Multi-step checkout, card form & payment
│   │   ├── compare/                 # Side-by-side AI product comparison
│   │   ├── home/                    # Deals, suggestions, and category showcases
│   │   ├── outfit/                  # Complete The Look & Home Office Setup
│   │   ├── product_details/         # Product view, variant picker & AI opinion
│   │   ├── tracking/                # Order timeline & self-service returns
│   │   ├── visual_search/           # Computer vision camera & image analysis
│   │   ├── voice/                   # Voice search modal & spoken conversation
│   │   └── wishlist/                # Saved products & variant transfers
│   │
│   └── main.dart                    # Application bootstrap & dependency injection
│
├── test/                            # 114 Automated Unit & Widget Test Suite
├── docs/                            # Swagger API schemas, audits & portfolio docs
└── pubspec.yaml                     # Dependencies & asset declarations
```

---

## 🚀 How to Run the Project

### Prerequisites
- Flutter SDK `^3.41.0`
- Dart SDK `^3.7.0`
- Android Studio / Xcode with emulator or physical device

### Quick Start
```bash
# 1. Clone repository
git clone https://github.com/YossefAhmed9/Daleel-e-shop.git
cd Daleel-e-shop

# 2. Install dependencies
flutter pub get

# 3. Run all automated tests
flutter test

# 4. Verify code quality with static analyzer
flutter analyze

# 5. Launch application
flutter run
```

---

## 👨‍💻 Author & Contact

**Yossef Ahmed**
- **GitHub:** [@YossefAhmed9](https://github.com/YossefAhmed9)
- **Project Repository:** [Daleel-e-shop](https://github.com/YossefAhmed9/Daleel-e-shop.git)
- **Specialization:** Senior Mobile Application Engineer | Flutter & Clean Architecture Specialist

