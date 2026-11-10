# 🛍️ Daleel E-Shop — Intelligent AI-Driven E-Commerce Ecosystem
### *Engineering Case Study & Architecture Documentation*

- **Framework**: Flutter 3.41.7 / Dart 3.7.0
- **Architecture**: Clean Architecture (Domain-Driven Design) + SOLID Principles
- **State Management**: Modular Feature Controllers (`ChangeNotifier` & `ValueNotifier`)
- **Testing**: 114 Automated Unit & Widget Tests (100% Passing)
- **Static Analysis**: 0 Analyzer Errors / Strict Linting
- **Localization**: Native Arabic (RTL) & English (LTR) with dynamic runtime switching
- **Repository**: [https://github.com/YossefAhmed9/Daleel-e-shop.git](https://github.com/YossefAhmed9/Daleel-e-shop.git)

---

## 1. Executive Summary
**Daleel E-Shop (دليل شوب)** is a production-grade, enterprise-ready mobile commerce platform built with **Flutter** and **Dart**. Going beyond traditional static catalog apps, Daleel integrates a multi-modal **AI Shopping Assistant** that enables users to discover, analyze, and purchase products through natural voice dialogue, computer vision image analysis, automated outfit coordination, and synthesized review intelligence.

Built with a strict **Clean Architecture (Domain-Driven Design)** approach, the project features **114 automated unit and widget tests**, 0 static analyzer issues, full bilingual localization (Arabic RTL and English LTR), a multi-currency conversion engine, and a complete order management and returns lifecycle.

---

## 2. The Problem & Strategic Solution

### The Friction Points in Traditional E-Commerce
1. **Passive Search & High Discovery Burden**: Keyword-based search fails when users do not know exact technical names or product identifiers.
2. **Review Fatigue**: Sifting through dozens of mixed reviews to evaluate quality is tedious and time-consuming.
3. **Rigid Experience**: Legacy e-commerce apps lack multimodal interfaces (spoken queries, image matching) and regional currency adaptability.

### Daleel's Intelligent Solutions
- **Conversational Voice Dialogue with Read-Aloud TTS**: Spoken search queries in Arabic or English with natural audio answers synthesized via `flutter_tts`.
- **Neural Visual Search**: Photo snapping or gallery upload with automated product matching via AI vision analysis.
- **AI Stylist & Curated Bundles**: Context-aware outfit coordination ("Complete The Look") and workspace bundles ("Home Office Setup") with category boundary enforcement.
- **Review Synthesis Engine**: Automated extraction of a single-sentence Verdict, Pros, Cons, and "Best For" user personas.
- **Enterprise Commerce Reliability**: Server-synced cart, promo code verification, tokenized card payments, 3DS authentication, OTP verification, live visual order steppers, and self-service photo returns.

---

## 3. System Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                    Presentation Layer                       │
│    Screens, Custom Widgets, Controllers (ChangeNotifier)     │
└───────────────┬─────────────────────────────▲───────────────┘
                │ Dispatches                  │ Re-renders on
                │ Intents                     │ State Changes
┌───────────────▼─────────────────────────────┴───────────────┐
│                     Domain Layer (Core)                     │
│      Entities, Repository Contracts, Granular UseCases      │
└───────────────▲─────────────────────────────────────────────┘
                │ Implements Contracts
┌───────────────┴─────────────────────────────────────────────┐
│                      Data Layer                             │
│   Repository Implementations, Remote DataSources (Dio),     │
│   Serialization Models (DTOs with fallback guards)          │
└───────────────▲─────────────────────────────────────────────┘
                │ Integrates
┌───────────────┴─────────────────────────────────────────────┐
│                  Core Infrastructure                        │
│   Network Engine (DioHelper), ErrorFormatter, Localization  │
│   Engine (RTL/LTR), Dynamic Multi-Currency Controller       │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Multi-Modal AI Capabilities

1. **Conversational Voice Search (`TtsService`)**:
   - Continuous bidirectional conversation with "Speak Again" ("تحدث مجدداً") loop.
   - Automatic language detection (`ar-SA` vs `en-US`).
   - Text sanitization stripping markdown asterisks, raw URLs, and emojis for natural speech cadence.
   - Headless unit testing isolation to prevent `MissingPluginException`.

2. **Neural Visual Search (`AiProductExtractor`)**:
   - Adaptive parsing pipeline extracting structured product recommendations from heterogeneous LLM payloads (nested maps, lists, JSON-in-text).

3. **AI Stylist & Curated Bundles**:
   - Strict category boundary logic: prevents fallback pollution (e.g. will not surface unrelated tech items in fashion bundles if clothes are unavailable; displays clean, localized empty states).

4. **Product Opinion Synthesis**:
   - Extracts consensus insights: Verdict, Pros & Cons, and ideal buyer personas.

5. **Smart Comparison Tool**:
   - Evaluates specs, price, discounts, and ratings side-by-side with an algorithmic **AI Pick**.

---

## 5. Enterprise Commerce & Security

- **Multi-Currency Engine**: Dynamic real-time exchange rates (SAR, EGP, USD, AED, EUR, KWD, QAR) with offline persistence.
- **PCI-DSS Compliant Card Form**: Custom form with Luhn algorithm validation, real-time card brand detection, and tokenized submission.
- **3D-Secure (3DS) Integration**: In-app WebView intercepting banking OTP redirects and callbacks.
- **Order Lifecycle & Self-Service Returns**: Multi-step visual tracking stepper and photo-evidence return requests (`/api/returns`).

---

## 6. Screenshots Inventory (`daleel e-shop/`)

| # | Filename | Screen Feature |
|---|---|---|
| 1 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٠١٠_Video Player.jpg` | Onboarding & Animated AI Robot Avatar |
| 2 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٠٣٥_Video Player.jpg` | User Login & Authentication |
| 3 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٠٤٢_Video Player.jpg` | Account Registration |
| 4 | `Screenshot_٢٠٢٦١١١٠-٢٣٣١١٦_Video Player.jpg` | Home Feed & Multimodal AI Studio Bar |
| 5 | `Screenshot_٢٠٢٦١١١٠-٢٣٣١٤٠_Video Player.jpg` | Department & Category Browser |
| 6 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٥٤٣.jpg` | Daleel AI Assistant Dialogue |
| 7 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٦٤٩.jpg` | Visual Search & TTS Voice Read-Aloud |
| 8 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٢٣٠_Video Player.jpg` | Wishlist with Filter Chips |
| 9 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٢٤٦_Video Player.jpg` | Side-by-Side Product Comparison |
| 10 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٤٣٦.jpg` | Cart & Real-Time Promo Validation |
| 11 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٤٥٧.jpg` | Multi-Step Checkout Accordion |
| 12 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٣٤١_Video Player.jpg` | Card Form with 3DS Toggle |
| 13 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٥٠٥.jpg` | Payment Status & Order Confirmation |
| 14 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٥٢٤.jpg` | Order Details & Live Shipment Tracking |
| 15 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٣٢٤_Video Player.jpg` | Order History & Invoice Archive |
| 16 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٤١٣.jpg` | Real-Time Push Notifications |
| 17 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٤٢٢.jpg` | Dynamic Currency Selection Sheet |
| 18 | `Screenshot_٢٠٢٦١١١٠-٢٣٣٣١٤_Video Player.jpg` | Profile & Account Management |
