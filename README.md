# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# React Portfolio Website

A modern, responsive personal portfolio website built using React and Tailwind CSS. This project showcases my skills, projects, and contact information through a clean and professional user interface.

## 🚀 Features

- **Component-Based Architecture:** Built using reusable React components such as Navbar, Hero, Skills, Projects, Contact, and Footer.
- **Dynamic Projects Section:** Displays project information using an array of objects, props, and the JavaScript `map()` method.
- **Dark/Light Mode:** Interactive theme toggle using React's `useState` hook.
- **Responsive Navigation:** Mobile-friendly hamburger menu with interactive navigation links.
- **Responsive Design:** Styled with Tailwind CSS for different screen sizes.
- **GitHub Integration:** Direct links to project repositories.

## 🛠️ Tech Stack

- React.js
- JavaScript
- Vite
- Tailwind CSS
- HTML5
- CSS3
- Git & GitHub

## 📂 Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── project.js
├── App.jsx
├── main.jsx
└── index.css
```

## ⚙️ Installation & Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd react-portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## 🎯 Project Objective

The objective of this project was to understand React fundamentals, component-based development, props, state management using hooks, dynamic data rendering, and responsive UI development using Tailwind CSS.

## 👨‍💻 Author

**Dhyey Trivedi**

B.Sc. Computer Applications Student

GitHub: [dhyeytrivediljcca-gif](https://github.com/dhyeytrivediljcca-gif)

---

*Built with React and Tailwind CSS.*

## Task: React Router, Forms & API Integration

### Overview
Implemented a multi-page React application using React Router, controlled forms with validation, and GitHub REST API integration to fetch and display public repositories.

### Features

**1. React Router**
- Implemented client-side routing using `react-router-dom`.
- Created four pages:
  - Home
  - Projects
  - Contact
  - GitHub

**2. Controlled Contact Form**
- Managed form inputs using React `useState`.
- Implemented form validation.
- Added required field validation.
- Validated email format.
- Added minimum message length validation.
- Displayed success and error messages.

**3. GitHub REST API Integration**
- Integrated the GitHub REST API to fetch public repositories.
- Used `useEffect` to fetch repository data when the component loads.
- Used `useState` to manage repository data.
- Displayed repository information dynamically using `.map()`.

**4. Repository Details**
- Repository name
- Description
- Programming language
- Stars count
- Forks count
- Last updated date
- Direct repository links

**5. API States**
- Loading state while fetching data.
- Error handling if the API request fails.
- Empty state when no repositories are available.

**6. UI & Responsiveness**
- Responsive repository cards.
- Light and dark theme support.
- Mobile-friendly layout.

### Technologies Used
- React.js
- JavaScript (ES6+)
- React Router DOM
- Tailwind CSS
- GitHub REST API
- HTML5
- CSS3

### Learning Outcomes
- Understanding React Router and client-side navigation.
- Working with controlled components and form validation.
- Understanding React Hooks (`useState` and `useEffect`).
- Fetching and displaying data from external APIs.
- Handling asynchronous operations, loading states, and errors.

### Submission
- GitHub Repository: [Add your repository URL]
- Screenshot: GitHub repositories page showing fetched API data.
