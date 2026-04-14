# FuelCircle Development Plan (React + Vite)

Based on the project requirements outlined in `project_understanding.md`, here is the phased execution plan to build the responsive frontend prototype for FuelCircle.

## Phase 1: Project Setup & Foundation
**Goal:** Establish the technical skeleton and design system.
1. **Initialize App:** Scaffold the project using `npx create-vite@latest fuelcircle --template react`.
2. **Routing:** Install and configure React Router for navigating between the 4 main screens (Dashboard, Suggestions, Community, Profile).
3. **Design System:** Configure `index.css` with a modern vanilla CSS design system. This includes:
   - Color palettes (vibrant gradients, dark/light modes).
   - Typography (e.g., 'Inter' from Google Fonts).
   - Utility classes for glassmorphism and flex/grid layouts.
   - Breakpoints for mobile and desktop responsiveness.

## Phase 2: Mock Data & Global State
**Goal:** Create the data layer to power our dynamic prototype.
1. **Data Structures:** Implement a centralized `src/data/mockData.js` file.
2. **Populate Entities:**
   - `FuelScore` metrics (aggregate, nutrition, hydration, sleep, activity).
   - `HabitStreaks` array.
   - `Suggestions` logic/array (adaptive to the fuel score).
   - `FuelCircles` list (College Students, Diabetes Friendly Eating, Healthy Meals Under ₹100), including membership metrics and leaderboard previews.
   - `ChallengeBanner` and `Insights` properties.

## Phase 3: Shared Components Architecture
**Goal:** Build reusable visual building blocks.
1. **Navigation:** Create a responsive `NavBar` (bottom navigation for mobile, side/top bar for desktop).
2. **Card System:** Develop a generic, glassmorphic `Card` component to serve as the base wrapper.
3. **Specialized UI Variants:**
   - `HabitStreakCard`: To display habit progress.
   - `SuggestionCard`: For daily insights and the smart suggestions feed.
   - `CircleCard`: For communities with leaderboard preview slots.
   - `FuelScoreVisualizer`: A prominent, visual representation of the calculated user score.

## Phase 4: Screen Implementation
**Goal:** Assemble the specific application views using the shared components and mock data.
1. **Dashboard (`src/pages/Dashboard.jsx`)**: 
   - Combine the `FuelScoreVisualizer`, top `InsightCard`, `DailySuggestionCard`, and a list of active `HabitStreakCard`s.
2. **Suggestions (`src/pages/Suggestions.jsx`)**:
   - Render the complete adaptive feed using multiple `SuggestionCard`s tailored to current health metrics.
3. **Community (`src/pages/Community.jsx`)**:
   - Highlight the active `ChallengeBanner`.
   - List the 3 required `CircleCard`s with interactive elements (e.g., "Join" buttons).
4. **Profile (`src/pages/Profile.jsx`)**:
   - Render personalized summary stats.
   - Inject a graphical placeholder component for FuelScore history tracking.

## Phase 5: Polish & Interactions
**Goal:** Ensure the app feels "premium" and functional.
1. **Micro-animations:** Add subtle hover effects and transition times (e.g., scale transitions on cards, smooth route changes).
2. **Responsive QA:** Test standard mobile views vs. desktop window sizes to ensure layout reflow behaves cleanly without breaking the UI.
3. **Linting & Code Cleanup:** Ensure the frontend behaves flawlessly for presentation purposes without throwing browser console errors.
