PRD.md: Ziraat Gebelik Takip (Livestock Pregnancy Tracker)
1. Project Overview
Goal: A minimalist, high-performance mobile app for farmers to calculate and track animal pregnancy due dates.
Target Platform: Mobile (Android & iOS via Expo/React Native).
Primary Persona: Livestock owners who need quick, offline calculations.

2. Tech Stack
Framework: Expo (React Native)

Language: JavaScript (ES6+)

State Management: React Hooks (useState, useEffect)

Persistence: AsyncStorage (Local storage, no backend needed for speed)

UI Library: react-native-paper (for clean, professional Material Design)

Date Handling: date-fns

3. App Features (Single Page Architecture)
To ensure one-shot coding and instant publishing, the app will consist of two main tabs: Calculator and My Records.

A. Calculator Screen
Animal Selector: A dropdown or toggle for:

Cow (İnek) - 283 days

Sheep (Koyun) - 150 days

Goat (Keçi) - 150 days

Mare (Kısrak) - 336 days

Date Picker: To select the "Insemination/Mating Date".

Result Display: Large, bold text showing the "Estimated Due Date" and "Days Remaining".

Save Button: A button to save this record locally with a custom label (e.g., "Ear Tag 123").

B. My Records Screen
List View: Cards showing saved animals, their due dates, and a countdown.

Delete Action: Swipe or button to remove records.

Progress Bar: A visual indicator of how much of the pregnancy has passed.

4. Logic & Constants (Embed in Code)
JavaScript
const GESTATION_PERIODS = {
  Cow: 283,
  Sheep: 150,
  Goat: 150,
  Mare: 336
};
5. UI/UX Requirements
Theme: Nature-inspired colors (Primary: #2E7D32 Green, Secondary: #FFA000 Amber).

Typography: Bold, easy-to-read numbers (important for outdoor use).

Empty State: Friendly message if no records are saved.

Language: Turkish and English(as requested by user) .

6. Implementation Instructions for AI
Standard Expo Setup: Use expo-template-blank.

No External Assets: Use only lucide-react-native or @expo/vector-icons for icons.

One-File-Logic: If possible, keep the logic in a clean directory structure but ensure all components are exported correctly for a single-shot run.

Validation: Ensure future dates cannot be selected for insemination.