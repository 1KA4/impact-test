# Impact E-commerce

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)

## 🛠 Tech Stack

- **Framework**: Next.js 15.5.4 with App Router
- **UI Library**: React 19.1.1
- **Language**: TypeScript 5.9.2
- **Styling**: CSS Modules
- **Icons**: Lucide React
- **API**: Fake Store API
- **Linting**: ESLint with Prettier
- **Build Tool**: Turbopack (Next.js Turbo mode)

## 📦 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js**: >= 18.0.0 (LTS version recommended)
- **npm**: >= 9.0.0 (comes with Node.js)

You can check your versions by running:
```bash
node --version
npm --version
```

## 🚀 Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd impact-test
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install all required dependencies listed in `package.json`.

## 🏃 Running the Application

### Development Mode

To run the application in development mode with hot-reload:

```bash
npm run dev
```

The application will be available at:
- **Local**: http://localhost:3000
- **Network**: http://<your-ip>:3000

The development server includes:
- Hot module replacement (HMR)
- Detailed error messages
- Source maps for debugging
- Turbopack for faster builds

### Production Mode

To build and run the application in production mode:

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Start the production server**:
   ```bash
   npm start
   ```

The production build includes:
- Optimized bundles
- Minified code
- Console logs removed
- Server-side rendering enabled

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build production application |
| `npm start` | Start production server (requires build first) |
| `npm run lint` | Run ESLint to check for code issues |
| `npm run lint:fix` | Automatically fix linting issues |
| `npm run type-check` | Check TypeScript types without building |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check if code is formatted correctly |

## 📁 Project Structure

```
impact-test/
├── app/                          # Next.js App Router pages
│   ├── categories/[slug]/        # Dynamic category pages
│   │   ├── _components/          # Category-specific components
│   │   ├── _styles/              # Category page styles
│   │   ├── page.tsx              # Main category page
│   │   ├── loading.tsx           # Loading UI
│   │   ├── error.tsx             # Error boundary
│   │   └── not-found.tsx         # 404 page
│   ├── cart/                     # Shopping cart page
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/                   # Reusable components
│   ├── cart/                     # Cart-related components
│   ├── layout/                   # Layout components (Header, Footer)
│   ├── main/                     # Homepage components
│   ├── providers/                # React context providers
│   └── ui/                       # UI components (Button, Card, etc.)
├── lib/                          # Utility functions and configs
│   ├── api.ts                    # API functions
│   ├── cart.ts                   # Cart management logic
│   ├── constants.ts              # App constants
│   └── utils.ts                  # Helper functions
├── types/                        # TypeScript type definitions
├── public/                       # Static assets
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── next.config.js                # Next.js configuration
└── eslint.config.mjs             # ESLint configuration
```
