# Todo Master

A modern, high-performance Todo application built with React, TypeScript, and Vite. This application demonstrates advanced frontend techniques including list virtualization, global state management with Context API, and client-side search optimization.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🌟 Features

- **🚀 High Performance**: Utilizes `react-window` and `react-virtualized-auto-sizer` to efficiently render large lists of todos without lag.
- **🎨 Glassmorphism Design**: Styled with **Tailwind CSS v4**, featuring a modern, frosted-glass aesthetic with smooth gradients.
- **🔍 Instant Search**: Client-side filtering ensures search results (e.g., "phone", "make") appear instantly.
- **📄 Detailed Views**: Navigate to a dedicated details page for each task with routing handled by `react-router-dom`.
- **⚡ State Management**: Clean and scalable global state management using **React Context API** and custom hooks.
- **📱 Responsive**: Fully responsive layout that handles window resizing gracefully.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Virtualization**: [react-window](https://github.com/bvaughn/react-window)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API**: [DummyJSON](https://dummyjson.com/)

## 📂 Project Structure

```bash
src/
├── components/         # UI Components
│   ├── SearchBar.tsx   # Debounced search input
│   └── TodosTable.tsx  # Virtualized table with AutoSizer & Actions
├── context/
│   └── TodoContext.tsx # Global state provider
├── hooks/
│   └── useTodos.ts     # Custom hook (consumer of context)
├── pages/
│   ├── HomePage.tsx    # Main dashboard
│   └── TodoDetailsPage.tsx # Detailed view
├── services/
│   └── api.ts          # API integration (axios + client-side filtering)
├── types/
│   └── todo.ts         # TypeScript definitions
├── App.tsx             # Route definitions
└── main.tsx            # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/todo-master.git
   cd todo-master
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 🏗️ Build for Production

To create a production-ready build:

```bash
npm run build
```

This will generate optimized static assets in the `dist` directory.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
