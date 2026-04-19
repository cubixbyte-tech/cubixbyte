# Personal Finance Tracker

A modern, responsive personal finance tracking application built with React, TypeScript, and Appwrite.

## Tech Stack

- **Frontend**: React 19.2.5, TypeScript
- **Styling**: TailwindCSS, Custom CSS with theme tokens
- **Backend**: Appwrite (Authentication, Database, Storage)
- **PWA**: Progressive Web App support (offline capabilities)
- **Icons**: Lucide React
- **Fonts**: Inter, Manrope

## Project Structure

```
src/
├── components/
│   ├── ui/              # Global UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── InputField.tsx
│   │   ├── KpiCard.tsx
│   │   ├── Modal.tsx
│   │   ├── Select.tsx
│   │   ├── Spinner.tsx
│   │   ├── Skeleton.tsx
│   │   └── FormField.tsx
│   └── global/          # Global shared components
├── pages/               # Page components
│   └── [pageName]/
│       ├── view/        # Main page view
│       └── [components] # Page-specific components
├── types/               # TypeScript type definitions
│   ├── modal.ts
│   └── dashboard.ts
├── layouts/             # Layout components
│   └── MainLayout.tsx
├── lib/                 # Utility functions
│   └── utils.ts
└── index.css           # Global styles with theme tokens
```

## Features

### Core Features
- Transaction tracking (income/expenses)
- Dashboard with KPI cards
- Category management
- Search and filtering
- Data visualization (charts)

### Advanced Features
- Budgeting per category
- Recurring transactions
- Offline support (PWA)
- Export data (CSV)
- Push notifications

## Available Scripts

### `npm start`

Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

### `npm run eject`

**Note: This is a one-way operation.** Ejects from Create React App for full configuration control.

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Appwrite**:
   - Set up an Appwrite project
   - Add your Appwrite configuration to the project
   - Configure authentication and database

3. **Start the development server**:
   ```bash
   npm start
   ```

## Global Components

### Button
Variants: primary, secondary, outline, ghost, glass, destructive, black, orange
Sizes: sm, md, lg

### Card
Glass-morphism card with header, title, description, content, and footer sections.

### Badge
Status badges with multiple variants: default, success, warning, error, info, outline, emerald, rose, amber, teal, slate, sky

### InputField
Labeled input with floating label, error states, icons, and password toggle.

### KpiCard
Key Performance Indicator card for dashboard metrics.

### Modal
Accessible modal with backdrop, keyboard support, and body scroll lock.

### Select
Custom select dropdown with search, flags support, and portal rendering.

## Theme Tokens

The project uses CSS custom properties for theming:

- **Brand Colors**: `--color-brand-primary`, `--color-brand-secondary`, `--color-brand-text`, `--color-brand-border`
- **Typography Colors**: `--color-text-primary`, `--color-text-secondary`, `--color-text-body`, etc.
- **Fonts**: `--font-inter`, `--font-manrope`
- **Shadows**: `--shadow-glass`

## Path Aliases

TypeScript path aliases are configured for cleaner imports:
- `@/` → `src/`
- `@/components/*` → `src/components/*`
- `@/lib/*` → `src/lib/*`
- `@/types/*` → `src/types/*`
- `@/layouts/*` → `src/layouts/*`
- `@/pages/*` → `src/pages/*`

## License

MIT
