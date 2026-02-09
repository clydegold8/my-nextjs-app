# User Management Dashboard

A modern, responsive User Management Dashboard built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**. This application demonstrates a clean and intuitive interface for managing user data with full CRUD (Create, Read, Update, Delete) capabilities.

## 🚀 Features

-   **User Management:** Easily add, edit, and delete users.
-   **Responsive Design:** Optimized for both desktop and mobile devices.
-   **Modern UI/UX:** Clean interface with glassmorphism touches and smooth transitions.
-   **Dark Mode Support:** Automatically adapts to your system's theme preference.
-   **Real-time Feedback:** Toast notifications for all actions using `sonner`.
-   **Mock Backend:** Currently uses in-memory data management for demonstration purposes.

## 🛠️ Technology Stack

-   **Framework:** [Next.js 16](https://nextjs.org/) (App Directory)
-   **Library:** [React 19](https://react.dev/)
-   **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Notifications:** [Sonner](https://sonner.emilkowal.ski/)

## 🏁 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have the following installed:
-   [Node.js](https://nodejs.org/) (v18.17.0 or higher recommended)
-   [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd my-nextjs-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the development server:**
    ```bash
    npm run dev
    ```

2.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

### Building for Production

To create an optimized production build:

1.  **Build the application:**
    ```bash
    npm run build
    ```

2.  **Start the production server:**
    ```bash
    npm run start
    ```

## 📂 Project Structure

-   `app/`: Contains the main application code (pages, layouts, components).
    -   `page.tsx`: The main dashboard page with all logic.
    -   `layout.tsx`: Root layout configuration.
    -   `globals.css`: Global styles and Tailwind directives.
-   `public/`: Static assets.
-   `next.config.ts`: Next.js configuration.
-   `tailwind.config.ts`: Tailwind CSS configuration (if applicable, though v4 handles much automatically).

## 📝 Notes

-   **Data Persistence:** Currently, this application uses local state (`useState`) with mock data. Changes (adding/editing/deleting users) will **mostly** not persist if you refresh the page (unless specific persistence logic is added later).
-   **Linting:** Run `npm run lint` to check for code quality issues.
