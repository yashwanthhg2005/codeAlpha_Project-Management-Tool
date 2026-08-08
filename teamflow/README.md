# TeamFlow – Collaborative Project Management Tool

**TeamFlow** is a modern, responsive, full-featured project management workspace inspired by Trello and Asana. It features a premium dark/light mode SaaS interface incorporating dashboard telemetry, Kanban board tracking, drag-and-drop mechanics, deadline calendars, and mock team communication pipelines.

## Live Demo
The application is built strictly as a static website. It operates without a backend database or complicated build setups, using the browser's `localStorage` to simulate authentication sessions, project boards, checklists, notifications, and user profiles.

---

## 🌟 Key Features

1. **Dashboard Overview**:
   - Welcome greetings relative to time of day.
   - Dynamic metrics reporting active/completed tasks, projects count, and members registry.
   - Summary lists of recent active projects and personal assigned tasks.

2. **Authentication Interface**:
   - LocalStorage simulated login/registration portal.
   - Remember Me configuration and error validations.
   - Session tracking maintaining login status on page refreshes.

3. **Kanban Project Board**:
   - Four structural column pipelines: *To Do*, *In Progress*, *Review*, and *Done*.
   - HTML5 drag-and-drop handlers for shifting card progress levels.
   - Filters sorting cards by priority levels, assignees, search queries, or due dates.

4. **Task Operations Overlay**:
   - Checklist management displaying interactive completion percentage tracking bars.
   - Relative timestamp comment streams allowing task communication.
   - Modals supporting creation, adjustments, or removal of tasks.

5. **Telemetry Calendar**:
   - Dynamically calculated month grid plotting due date tags.
   - Alternative Week and List views sorting schedules chronologically.
   - Clickable cell elements supporting calendar task creations.

6. **Team Management & Customizations**:
   - Role assignments (Admin, PM, Developer, Designer, Member).
   - Mock invitation systems adding members to workspaces.
   - Notification engine tracking task assignments, comment postings, and project additions.
   - Themes switching support (Dark Navy vs Pure Light) persisting across sessions.

---

## 🛠️ Technology Stack

- **Structure**: HTML5 (Clean semantic skeleton markup)
- **Styling**: Vanilla CSS3 (Custom design tokens, CSS Grid/Flexbox layouts, Glassmorphism, animations, responsive breakpoints)
- **Logic**: Vanilla JavaScript (Drag and Drop, storage engine, UI routers, calendars calculation, notifications, search indices)

---

## 🚀 How to Run Locally

Since TeamFlow is a static application, you do not need Node.js, databases, or local servers to test the project.

### Option 1: Double Click
1. Download the `teamflow` folder to your computer.
2. Navigate inside the folder and double-click the `index.html` file.
3. The project will open directly inside your default web browser (Chrome, Safari, Firefox, Edge, etc.).

### Option 2: Live Server (Recommended for developers)
If you are using Visual Studio Code:
1. Install the **Live Server** extension.
2. Open the `teamflow` folder in VS Code.
3. Click the **Go Live** button in the bottom right corner of your status bar.
4. Your browser will open the app on `http://127.0.0.1:5500/index.html`.

---

## 📤 GitHub Pages Deployment

To host this project for free on GitHub Pages:

1. **Create a GitHub Repository**:
   - Go to your GitHub account and click **New Repository**.
   - Set a name (e.g. `teamflow-app`) and keep it Public.
   
2. **Upload Project Files**:
   - Clone the repo locally or upload files directly through the GitHub web interface.
   - Ensure the root of your repository contains `index.html`, `style.css`, `script.js`, and this `README.md`.
   
3. **Configure Pages Settings**:
   - Go to the **Settings** tab of your GitHub repository.
   - In the left sidebar under the "Code and automation" section, click on **Pages**.
   - Under the "Build and deployment" section, set the source to **Deploy from a branch**.
   - Select the branch as `main` (or `master`) and folder as `/ (root)`.
   - Click **Save**.
   
4. **Access the Application**:
   - Wait 1-2 minutes for the GitHub Action to build the deployment.
   - Refresh the page, and you will see the generated URL at the top (e.g., `https://username.github.io/teamflow-app/`).
