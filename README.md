<!-- @format -->

## 🛠️ Project Write-Up: Interactive Workspace Builder (Coding Test)

### Approach & Design Philosophy

The goal was to transform a traditional, static product catalog into an immersive, highly visual configuration experience for `monis.rent`.

From a UI/UX perspective, I implemented a **clean, premium, and minimalist aesthetic** using a high-contrast slate and white palette with sharp tropical teal accents. Architecturally, instead of a rigid step-by-step wizard, I designed a **non-linear configuration flow**. Users can seamlessly jump between core items (Desks, Chairs) and peripheral lifestyle zones (Coffee Station, Outdoor Gear). The central visual canvas acts as a real-time reactive interface, instantly mirroring the application's underlying state to drive user engagement and emotional ownership.

### Tech Stack & Architectural Decisions

- **Next.js (App Router) & React:** Selected for structural scalability and seamless hydration.
- **State Architecture:** The entire builder relies on a **single source of truth (unified state)**. Components are modularized and decoupled; the selection panels and the visual canvas share state efficiently, preventing layout desynchronization.
- **Performance Optimization:** Computed values—such as the total monthly rent and item breakdowns—are wrapped in `useMemo` to prevent redundant calculations during frequent UI state toggles.
- **Tailwind CSS:** Utilized absolute positioning, arbitrary values, and hardware-accelerated transitions to build the interactive canvas layer smoothly without relying on heavy canvas drawing libraries.

### Edge Cases Handled

- **Mutual Exclusivity:** Handled conflicting item states programmatically (e.g., toggling "Triple Monitors" automatically unchecks "Dual Monitors" and updates the canvas and price calculation seamlessly).
- **Zero-State & Base Prices:** Ensured the UI elegantly handles a "bare desk" scenario without breaking layout constraints or crashing the dynamic pricing counter.
