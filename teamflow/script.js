/**
 * TEAMFLOW – COLLABORATIVE PROJECT MANAGEMENT TOOL
 * VANILLA JAVASCRIPT CORE LOGIC
 */

// ==========================================================================
// 1. STATE & STORAGE MANAGEMENT
// ==========================================================================

let state = {
  users: [],
  projects: [],
  tasks: [],
  notifications: [],
  currentUser: null,
  activeView: 'landing',
  activeProjectBoardId: null,
  currentCalendarDate: new Date(),
  calendarLayout: 'month', // 'month', 'week', 'list'
  theme: 'dark'
};

// LocalStorage Keys
const KEYS = {
  USERS: 'teamflow_users',
  PROJECTS: 'teamflow_projects',
  TASKS: 'teamflow_tasks',
  NOTIFICATIONS: 'teamflow_notifications',
  CURRENT_USER: 'teamflow_currentUser',
  THEME: 'teamflow_theme'
};

// Initialize Application Data
function initStorage() {
  // Load Users
  const storedUsers = localStorage.getItem(KEYS.USERS);
  if (storedUsers) {
    state.users = JSON.parse(storedUsers);
  } else {
    state.users = getDemoUsers();
    localStorage.setItem(KEYS.USERS, JSON.stringify(state.users));
  }

  // Load Projects
  const storedProjects = localStorage.getItem(KEYS.PROJECTS);
  if (storedProjects) {
    state.projects = JSON.parse(storedProjects);
  } else {
    state.projects = getDemoProjects();
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(state.projects));
  }

  // Load Tasks
  const storedTasks = localStorage.getItem(KEYS.TASKS);
  if (storedTasks) {
    state.tasks = JSON.parse(storedTasks);
  } else {
    state.tasks = getDemoTasks();
    localStorage.setItem(KEYS.TASKS, JSON.stringify(state.tasks));
  }

  // Load Notifications
  const storedNotifications = localStorage.getItem(KEYS.NOTIFICATIONS);
  if (storedNotifications) {
    state.notifications = JSON.parse(storedNotifications);
  } else {
    state.notifications = getDemoNotifications();
    localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(state.notifications));
  }

  // Load Current User Session
  const storedSession = localStorage.getItem(KEYS.CURRENT_USER);
  if (storedSession) {
    state.currentUser = JSON.parse(storedSession);
  }

  // Load Theme
  const storedTheme = localStorage.getItem(KEYS.THEME);
  if (storedTheme) {
    state.theme = storedTheme;
  } else {
    state.theme = 'dark';
  }
}

// Sync current state object back to LocalStorage
function saveStateToStorage() {
  localStorage.setItem(KEYS.USERS, JSON.stringify(state.users));
  localStorage.setItem(KEYS.PROJECTS, JSON.stringify(state.projects));
  localStorage.setItem(KEYS.TASKS, JSON.stringify(state.tasks));
  localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(state.notifications));
  if (state.currentUser) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(state.currentUser));
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
  localStorage.setItem(KEYS.THEME, state.theme);
}

// ==========================================================================
// 2. DEMO SAMPLE DATA CREATION
// ==========================================================================

function getDemoUsers() {
  return [
    { id: 'usr-1', name: 'Alex Johnson', email: 'alex@example.com', password: '123456', role: 'Project Manager', avatar: 'AJ', color: '#4f46e5' },
    { id: 'usr-2', name: 'Rahul Sharma', email: 'rahul@example.com', password: 'password', role: 'Designer', avatar: 'RS', color: '#ec4899' },
    { id: 'usr-3', name: 'Priya Patel', email: 'priya@example.com', password: 'password', role: 'Developer', avatar: 'PP', color: '#10b981' },
    { id: 'usr-4', name: 'Vikram Singh', email: 'vikram@example.com', password: 'password', role: 'Developer', avatar: 'VS', color: '#06b6d4' },
    { id: 'usr-5', name: 'Sneha Reddy', email: 'sneha@example.com', password: 'password', role: 'Designer', avatar: 'SR', color: '#f97316' }
  ];
}

function getDemoProjects() {
  return [
    {
      id: 'proj-1',
      name: 'Website Redesign',
      description: 'Redesigning the company website for a modern glassmorphism aesthetic and optimized responsive mobile view layout.',
      ownerId: 'usr-1',
      members: ['usr-1', 'usr-2', 'usr-3', 'usr-5'],
      dueDate: '2026-09-15',
      priority: 'High',
      createdAt: '2026-08-01'
    },
    {
      id: 'proj-2',
      name: 'Mobile App Development',
      description: 'Building a cross-platform companion mobile app using native components and local persistence schemas.',
      ownerId: 'usr-3',
      members: ['usr-1', 'usr-3', 'usr-4'],
      dueDate: '2026-10-30',
      priority: 'Urgent',
      createdAt: '2026-08-05'
    },
    {
      id: 'proj-3',
      name: 'Marketing Campaign',
      description: 'Executing Q3 launch campaign for product feature expansion across key developer social channels.',
      ownerId: 'usr-1',
      members: ['usr-1', 'usr-2', 'usr-5'],
      dueDate: '2026-08-25',
      priority: 'Medium',
      createdAt: '2026-08-06'
    }
  ];
}

function getDemoTasks() {
  const now = Date.now();
  return [
    {
      id: 'tsk-1',
      projectId: 'proj-1',
      title: 'Design Kanban Board Layout',
      description: 'Create high-fidelity mockups of board cards using cards, avatars, badges, and drop shadows matching dark mode palettes.',
      assigneeId: 'usr-2',
      priority: 'High',
      status: 'todo',
      dueDate: '2026-08-15',
      createdAt: '2026-08-02',
      checklist: [
        { id: 'chk-1', text: 'Define color tokens', completed: true },
        { id: 'chk-2', text: 'Design card hover animations', completed: false },
        { id: 'chk-3', text: 'Review responsive mobile stacking', completed: false }
      ],
      comments: [
        { id: 'com-1', userId: 'usr-1', text: 'Great work! Let\'s update the button design.', timestamp: now - 3600000 * 2 },
        { id: 'com-2', userId: 'usr-2', text: 'Acknowledged. Adding checklist items for details.', timestamp: now - 600000 }
      ]
    },
    {
      id: 'tsk-2',
      projectId: 'proj-1',
      title: 'Setup Workspace Routing',
      description: 'Configure Vanilla JS router handler for swapping section containers without triggering page reloads.',
      assigneeId: 'usr-3',
      priority: 'Urgent',
      status: 'inprogress',
      dueDate: '2026-08-20',
      createdAt: '2026-08-02',
      checklist: [
        { id: 'chk-4', text: 'Create DOM view wrapper targets', completed: true },
        { id: 'chk-5', text: 'Add nav click listener triggers', completed: true },
        { id: 'chk-6', text: 'Handle URL back button push', completed: false }
      ],
      comments: []
    },
    {
      id: 'tsk-3',
      projectId: 'proj-1',
      title: 'Logo Iterations',
      description: 'Review logo typography styles and icon variations to align with clean SaaS branding guidelines.',
      assigneeId: 'usr-5',
      priority: 'Medium',
      status: 'review',
      dueDate: '2026-08-12',
      createdAt: '2026-08-03',
      checklist: [
        { id: 'chk-7', text: 'Sketch logo variations', completed: true }
      ],
      comments: [
        { id: 'com-3', userId: 'usr-5', text: 'Submitting drafts for review in the Slack workspace.', timestamp: now - 86400000 }
      ]
    },
    {
      id: 'tsk-4',
      projectId: 'proj-1',
      title: 'Competitor Analysis Research',
      description: 'Conduct audits of Trello and Asana UI elements. Map features list for custom dashboard reference.',
      assigneeId: 'usr-1',
      priority: 'Low',
      status: 'done',
      dueDate: '2026-08-05',
      createdAt: '2026-08-01',
      checklist: [
        { id: 'chk-8', text: 'Audit Trello board components', completed: true },
        { id: 'chk-9', text: 'Audit Asana checklist details', completed: true }
      ],
      comments: []
    },
    {
      id: 'tsk-5',
      projectId: 'proj-2',
      title: 'Database Schema Modeling',
      description: 'Outline client-side storage structures matching project, member, task, comment, and notification models.',
      assigneeId: 'usr-4',
      priority: 'Urgent',
      status: 'inprogress',
      dueDate: '2026-08-28',
      createdAt: '2026-08-05',
      checklist: [],
      comments: []
    }
  ];
}

function getDemoNotifications() {
  const now = Date.now();
  return [
    { id: 'nt-1', userId: 'usr-1', text: 'Rahul Sharma commented on your task "Design Kanban Board Layout".', read: false, timestamp: now - 600000, link: { view: 'board', projectId: 'proj-1', taskId: 'tsk-1' } },
    { id: 'nt-2', userId: 'usr-1', text: 'You were assigned a new task: "Competitor Analysis Research".', read: true, timestamp: now - 86400000 * 2, link: { view: 'board', projectId: 'proj-1', taskId: 'tsk-4' } },
    { id: 'nt-3', userId: 'usr-1', text: 'Project Website Redesign was updated successfully.', read: true, timestamp: now - 86400000 * 5 }
  ];
}

// ==========================================================================
// 3. TOAST NOTIFICATION POPUPS MANAGER
// ==========================================================================

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Icon selector based on toast type
  let icon = 'fa-circle-check';
  if (type === 'info') icon = 'fa-circle-info';
  if (type === 'warning') icon = 'fa-triangle-exclamation';
  if (type === 'danger') icon = 'fa-circle-xmark';

  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <div class="toast-content">${message}</div>
    <button class="toast-close"><i class="fa-solid fa-xmark"></i></button>
  `;

  // Append Toast to container
  container.appendChild(toast);

  // Close trigger click
  toast.querySelector('.toast-close').addEventListener('click', () => {
    dismissToast(toast);
  });

  // Auto dismiss after 4 seconds
  setTimeout(() => {
    dismissToast(toast);
  }, 4000);
}

function dismissToast(toast) {
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(10px)';
  setTimeout(() => {
    toast.remove();
  }, 300);
}

// ==========================================================================
// 4. ROUTER & VIEWS NAVIGATION CONTROLLER
// ==========================================================================

function showLandingPage() {
  hideAllViews();
  document.getElementById('view-landing').classList.remove('hidden');
  state.activeView = 'landing';
}

function showAuthPage(formType = 'login') {
  hideAllViews();
  document.getElementById('view-auth').classList.remove('hidden');
  switchAuthForm(formType);
  state.activeView = 'auth';
}

function switchAuthForm(formType) {
  const loginCard = document.getElementById('login-card');
  const registerCard = document.getElementById('register-card');
  
  // Clear any existing errors
  document.getElementById('login-error-container').classList.add('hidden');
  document.getElementById('register-error-container').classList.add('hidden');
  
  if (formType === 'login') {
    loginCard.classList.remove('hidden');
    registerCard.classList.add('hidden');
  } else {
    loginCard.classList.add('hidden');
    registerCard.classList.remove('hidden');
  }
}

function switchAppView(viewName, projectId = null) {
  // Check if session exists
  if (!state.currentUser) {
    showAuthPage('login');
    return;
  }

  hideAllViews();
  document.getElementById('view-app').classList.remove('hidden');

  // Hide all sub views in App Content Area
  const subViews = document.querySelectorAll('.app-view');
  subViews.forEach(view => view.classList.add('hidden'));

  // Update active sidebar nav indicators
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => item.classList.remove('active'));

  // Open corresponding sub-view target
  if (viewName === 'dashboard') {
    document.getElementById('view-dashboard').classList.remove('hidden');
    document.getElementById('nav-dashboard').classList.add('active');
    renderDashboardView();
  } else if (viewName === 'projects') {
    document.getElementById('view-projects').classList.remove('hidden');
    document.getElementById('nav-projects').classList.add('active');
    renderProjectsView();
  } else if (viewName === 'tasks') {
    document.getElementById('view-tasks').classList.remove('hidden');
    document.getElementById('nav-tasks').classList.add('active');
    renderMyTasksView();
  } else if (viewName === 'calendar') {
    document.getElementById('view-calendar').classList.remove('hidden');
    document.getElementById('nav-calendar').classList.add('active');
    renderCalendarView();
  } else if (viewName === 'members') {
    document.getElementById('view-members').classList.remove('hidden');
    document.getElementById('nav-members').classList.add('active');
    renderTeamMembersView();
  } else if (viewName === 'settings') {
    document.getElementById('view-settings').classList.remove('hidden');
    document.getElementById('nav-settings').classList.add('active');
    renderSettingsView();
  } else if (viewName === 'board' && projectId) {
    document.getElementById('view-board').classList.remove('hidden');
    state.activeProjectBoardId = projectId;
    renderBoardView(projectId);
  }

  // Update navbar layout fields
  updateNavbarUserInfo();
  updateNotificationsBadge();
  
  // Save application view state
  state.activeView = viewName;
  
  // Close mobile sidebar menu if it was open
  document.getElementById('app-sidebar').classList.remove('open');
}

function hideAllViews() {
  document.getElementById('view-landing').classList.add('hidden');
  document.getElementById('view-auth').classList.add('hidden');
  document.getElementById('view-app').classList.add('hidden');
}

// Mobile sidebar drawer controllers
function setupMobileMenuToggles() {
  const trigger = document.getElementById('mobile-menu-trigger');
  const sidebar = document.getElementById('app-sidebar');
  const closeBtn = document.getElementById('mobile-sidebar-close');

  if (trigger && sidebar && closeBtn) {
    trigger.addEventListener('click', () => {
      sidebar.classList.add('open');
    });
    closeBtn.addEventListener('click', () => {
      sidebar.classList.remove('open');
    });
  }

  // Landing Mobile Menu Toggle
  const landingToggle = document.getElementById('landing-mobile-toggle');
  const landingMenu = document.getElementById('landing-mobile-menu');
  if (landingToggle && landingMenu) {
    landingToggle.addEventListener('click', () => {
      landingMenu.classList.toggle('open');
      landingMenu.classList.toggle('hidden');
    });
  }
}

function toggleLandingMobileMenu() {
  const landingMenu = document.getElementById('landing-mobile-menu');
  if (landingMenu) {
    landingMenu.classList.add('hidden');
    landingMenu.classList.remove('open');
  }
}

// Password fields eye visibility toggling
function togglePasswordVisibility(fieldId) {
  const input = document.getElementById(fieldId);
  if (!input) return;
  
  const icon = input.nextElementSibling.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fa-regular fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fa-regular fa-eye';
  }
}

// ==========================================================================
// 5. USER AUTHENTICATION CONTROLLER (LOCALSTORAGE WORK)
// ==========================================================================

function handleLogin(event) {
  event.preventDefault();
  const emailInput = document.getElementById('login-email').value.trim();
  const passwordInput = document.getElementById('login-password').value;
  const rememberCheckbox = document.getElementById('login-remember').checked;
  const errorContainer = document.getElementById('login-error-container');

  errorContainer.classList.add('hidden');

  const matchUser = state.users.find(u => u.email.toLowerCase() === emailInput.toLowerCase() && u.password === passwordInput);
  
  if (matchUser) {
    state.currentUser = matchUser;
    
    // Save to storage
    saveStateToStorage();
    
    showToast(`Logged in successfully as ${matchUser.name}!`);
    switchAppView('dashboard');
    
    // Clear forms
    document.getElementById('login-form').reset();
  } else {
    errorContainer.classList.remove('hidden');
    showToast('Login failed. Please check your credentials.', 'danger');
  }
}

function handleRegister(event) {
  event.preventDefault();
  const name = document.getElementById('register-name').value.trim();
  const email = document.getElementById('register-email').value.trim();
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;
  const errorContainer = document.getElementById('register-error-container');
  const errorMsg = errorContainer.querySelector('.error-msg');

  errorContainer.classList.add('hidden');

  // Input Validation
  if (password.length < 6) {
    errorMsg.textContent = 'Password must be at least 6 characters.';
    errorContainer.classList.remove('hidden');
    return;
  }

  if (password !== confirmPassword) {
    errorMsg.textContent = 'Passwords do not match.';
    errorContainer.classList.remove('hidden');
    return;
  }

  // Check if email already registered
  const duplicate = state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (duplicate) {
    errorMsg.textContent = 'Email address already registered.';
    errorContainer.classList.remove('hidden');
    return;
  }

  // Create new user object
  const colors = ['#4f46e5', '#10b981', '#ec4899', '#f97316', '#06b6d4', '#8b5cf6'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  const newUser = {
    id: `usr-${Date.now()}`,
    name,
    email,
    password,
    role: 'Member',
    avatar: initials,
    color: randomColor
  };

  // Push user to state & storage
  state.users.push(newUser);
  state.currentUser = newUser;

  saveStateToStorage();
  showToast('Account created successfully! Welcome to TeamFlow.');
  
  // Clear forms
  document.getElementById('register-form').reset();
  
  // Redirect to Dashboard
  switchAppView('dashboard');
}

function handleLogout() {
  state.currentUser = null;
  state.activeProjectBoardId = null;
  localStorage.removeItem(KEYS.CURRENT_USER);
  
  showToast('Logged out successfully.');
  showLandingPage();
}

function triggerForgotPassword(event) {
  event.preventDefault();
  showToast('Password reset link sent to your registered email address (simulation).', 'info');
}

// Update DOM header user profile avatars
function updateNavbarUserInfo() {
  if (!state.currentUser) return;
  const user = state.currentUser;

  // Sidebar elements
  const sidebarAvatar = document.getElementById('sidebar-user-avatar');
  const sidebarName = document.getElementById('sidebar-user-name');
  const sidebarRole = document.getElementById('sidebar-user-role');
  
  // Navbar elements
  const navbarAvatar = document.getElementById('navbar-user-avatar');
  const navbarName = document.getElementById('navbar-user-name');

  if (sidebarAvatar) {
    sidebarAvatar.textContent = user.avatar;
    sidebarAvatar.style.backgroundColor = user.color;
  }
  if (sidebarName) sidebarName.textContent = user.name;
  if (sidebarRole) sidebarRole.textContent = user.role;

  if (navbarAvatar) {
    navbarAvatar.textContent = user.avatar;
    navbarAvatar.style.backgroundColor = user.color;
  }
  if (navbarName) navbarName.textContent = user.name;
}

// ==========================================================================
// 6. DASHBOARD RENDERING CONTROLS
// ==========================================================================

function renderDashboardView() {
  if (!state.currentUser) return;
  
  // Welcome Text
  const hour = new Date().getHours();
  let greeting = 'Good morning';
  if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
  if (hour >= 17) greeting = 'Good evening';
  document.getElementById('welcome-text').textContent = `${greeting}, ${state.currentUser.name} 👋`;

  // Calculate Statistics
  // Total projects user is member of
  const myProjects = state.projects.filter(p => p.members.includes(state.currentUser.id));
  const myTasks = state.tasks.filter(t => t.assigneeId === state.currentUser.id);
  const activeTasks = myTasks.filter(t => t.status !== 'done');
  const completedTasks = myTasks.filter(t => t.status === 'done');

  document.getElementById('stat-total-projects').textContent = myProjects.length;
  document.getElementById('stat-active-tasks').textContent = activeTasks.length;
  document.getElementById('stat-completed-tasks').textContent = completedTasks.length;
  document.getElementById('stat-total-members').textContent = state.users.length;

  // Render Recent Projects (limit to 3 recent projects)
  const recentGrid = document.getElementById('dashboard-recent-projects');
  recentGrid.innerHTML = '';

  if (myProjects.length === 0) {
    recentGrid.innerHTML = `
      <div class="empty-state-sm">
        <p>No active projects found. Create one to get started.</p>
        <button class="btn btn-primary btn-xs mt-2" onclick="openCreateProjectModal()">+ New Project</button>
      </div>
    `;
  } else {
    // Sort projects by created date descending or just slice last 3
    const slicedProjects = myProjects.slice(-3).reverse();
    
    slicedProjects.forEach(proj => {
      // Calculate project task statistics
      const projTasks = state.tasks.filter(t => t.projectId === proj.id);
      const total = projTasks.length;
      const completed = projTasks.filter(t => t.status === 'done').length;
      const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
      
      const card = document.createElement('div');
      card.className = 'project-row-card';
      card.setAttribute('onclick', `switchAppView('board', '${proj.id}')`);
      
      // Map members avatar initial strings
      const memberAvatars = proj.members.slice(0, 3).map(mId => {
        const u = state.users.find(x => x.id === mId);
        return u ? `<span class="avatar avatar-xs" style="background-color: ${u.color}" title="${u.name}">${u.avatar}</span>` : '';
      }).join('');
      
      let overflowIndicator = proj.members.length > 3 ? `<span class="avatar avatar-xs" style="background-color: var(--border-color); font-size:0.6rem; color:var(--text-secondary)">+${proj.members.length - 3}</span>` : '';

      card.innerHTML = `
        <div class="project-row-info">
          <h4>${proj.name}</h4>
          <p>${proj.description}</p>
        </div>
        <div class="project-row-metrics">
          <div class="avatar-stack">${memberAvatars}${overflowIndicator}</div>
          <div class="row-progress-text">${progress}%</div>
          <span class="badge ${getPriorityBadgeClass(proj.priority)}">${proj.priority}</span>
        </div>
      `;
      recentGrid.appendChild(card);
    });
  }

  // Render "Assigned to Me" Tasks
  const tasksContainer = document.getElementById('dashboard-my-tasks');
  tasksContainer.innerHTML = '';

  const activeMyTasks = myTasks.filter(t => t.status !== 'done');

  if (activeMyTasks.length === 0) {
    tasksContainer.innerHTML = `
      <div class="empty-state-sm">
        <i class="fa-regular fa-square-check" style="font-size:1.5rem; margin-bottom: 6px; color:var(--text-tertiary)"></i>
        <p>No active tasks assigned to you. Enjoy your day!</p>
      </div>
    `;
  } else {
    activeMyTasks.forEach(task => {
      const proj = state.projects.find(p => p.id === task.projectId);
      const projName = proj ? proj.name : 'Unknown';
      
      const item = document.createElement('div');
      item.className = 'task-simple-item';
      item.setAttribute('onclick', `openTaskDetailsModal('${task.id}')`);
      
      item.innerHTML = `
        <div class="task-simple-left">
          <span class="column-dot ${getDotClassForStatus(task.status)}"></span>
          <span class="task-simple-title">${task.title}</span>
        </div>
        <div class="task-simple-right">
          <span>${projName}</span>
          <span class="badge ${getPriorityBadgeClass(task.priority)}">${task.priority}</span>
        </div>
      `;
      tasksContainer.appendChild(item);
    });
  }
}

function getPriorityBadgeClass(priority) {
  if (priority === 'Low') return 'badge-cyan';
  if (priority === 'Medium') return 'badge-blue';
  if (priority === 'High') return 'badge-amber';
  if (priority === 'Urgent') return 'badge-red';
  return 'badge-indigo';
}

function getDotClassForStatus(status) {
  if (status === 'todo') return 'bg-red';
  if (status === 'inprogress') return 'bg-amber';
  if (status === 'review') return 'bg-blue';
  if (status === 'done') return 'bg-emerald';
  return 'bg-indigo';
}

// ==========================================================================
// 7. PROJECTS SECTION & PROJECT ACTIONS
// ==========================================================================

function renderProjectsView() {
  const container = document.getElementById('projects-grid-container');
  container.innerHTML = '';

  const myProjects = state.projects.filter(p => p.members.includes(state.currentUser.id));

  if (myProjects.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-folder-open"></i></div>
        <h3>No projects yet.</h3>
        <p>Create a project container to start mapping out tasks with your team.</p>
        <button class="btn btn-primary" onclick="openCreateProjectModal()">
          <i class="fa-solid fa-plus"></i> Create Your First Project
        </button>
      </div>
    `;
    return;
  }

  myProjects.forEach(proj => {
    const projTasks = state.tasks.filter(t => t.projectId === proj.id);
    const total = projTasks.length;
    const completed = projTasks.filter(t => t.status === 'done').length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    const owner = state.users.find(u => u.id === proj.ownerId);
    const ownerName = owner ? owner.name : 'Unknown';

    const memberAvatars = proj.members.slice(0, 4).map(mId => {
      const u = state.users.find(x => x.id === mId);
      return u ? `<span class="avatar avatar-xs" style="background-color: ${u.color}" title="${u.name}">${u.avatar}</span>` : '';
    }).join('');
    
    let overflowIndicator = proj.members.length > 4 ? `<span class="avatar avatar-xs" style="background-color: var(--border-color); font-size:0.6rem; color:var(--text-secondary)">+${proj.members.length - 4}</span>` : '';

    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('onclick', `switchAppView('board', '${proj.id}')`);

    // Due date formatted nicely
    const dateFormatted = new Date(proj.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    card.innerHTML = `
      <div class="project-card-header">
        <span class="badge ${getPriorityBadgeClass(proj.priority)}">${proj.priority}</span>
        <button class="btn-icon" onclick="event.stopPropagation(); openEditProjectModal('${proj.id}')"><i class="fa-regular fa-pen-to-square"></i></button>
      </div>
      <div>
        <h3 class="project-card-title">${proj.name}</h3>
        <p class="project-card-desc">${proj.description}</p>
      </div>
      
      <div class="project-card-progress">
        <div class="project-progress-row">
          <span>Progress</span>
          <span>${progress}% (${completed}/${total} Tasks)</span>
        </div>
        <div class="progress-bar-wrapper">
          <div class="progress-bar-fill" style="width: ${progress}%"></div>
        </div>
      </div>

      <div class="project-card-footer">
        <div class="avatar-stack">${memberAvatars}${overflowIndicator}</div>
        <span class="project-card-meta"><i class="fa-regular fa-calendar"></i> ${dateFormatted}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

function openCreateProjectModal() {
  document.getElementById('project-modal-title').textContent = 'Create New Project';
  document.getElementById('project-modal-id').value = '';
  document.getElementById('project-modal-form').reset();
  
  // Load members checklist
  renderProjectMembersChecklist([]);
  
  document.getElementById('project-modal-submit-btn').textContent = 'Create Project';
  openModal('modal-project');
}

function openEditProjectModal(projectId) {
  const proj = state.projects.find(p => p.id === projectId);
  if (!proj) return;

  // Access control: only owner can edit project metadata
  if (proj.ownerId !== state.currentUser.id) {
    showToast('Permission denied. Only the project owner can edit project settings.', 'warning');
    return;
  }

  document.getElementById('project-modal-title').textContent = 'Edit Project Settings';
  document.getElementById('project-modal-id').value = proj.id;
  document.getElementById('project-name').value = proj.name;
  document.getElementById('project-desc').value = proj.description;
  document.getElementById('project-duedate').value = proj.dueDate;
  document.getElementById('project-priority').value = proj.priority;

  // Load members checkbox checklist, keeping existing checked
  renderProjectMembersChecklist(proj.members);

  document.getElementById('project-modal-submit-btn').textContent = 'Save Changes';
  openModal('modal-project');
}

function renderProjectMembersChecklist(selectedMemberIds = []) {
  const container = document.getElementById('project-members-checklist');
  container.innerHTML = '';

  // Exclude current user from selection list (as they are auto-included as owner/member)
  const availableUsers = state.users.filter(u => u.id !== state.currentUser.id);

  availableUsers.forEach(user => {
    const isChecked = selectedMemberIds.includes(user.id);
    const row = document.createElement('label');
    row.className = 'member-checklist-row';
    row.innerHTML = `
      <input type="checkbox" value="${user.id}" ${isChecked ? 'checked' : ''} class="proj-member-check">
      <span class="avatar avatar-xs" style="background-color: ${user.color}">${user.avatar}</span>
      <span>${user.name} (${user.role})</span>
    `;
    container.appendChild(row);
  });
}

function handleProjectSubmit(event) {
  event.preventDefault();
  const projId = document.getElementById('project-modal-id').value;
  const name = document.getElementById('project-name').value.trim();
  const description = document.getElementById('project-desc').value.trim();
  const dueDate = document.getElementById('project-duedate').value;
  const priority = document.getElementById('project-priority').value;

  // Collect checked members
  const memberCheckboxes = document.querySelectorAll('.proj-member-check');
  const members = [state.currentUser.id]; // Owner is always in members list
  memberCheckboxes.forEach(cb => {
    if (cb.checked) {
      members.push(cb.value);
    }
  });

  if (projId) {
    // Edit existing project
    const projIndex = state.projects.findIndex(p => p.id === projId);
    if (projIndex > -1) {
      // Find newly added members to send notifications
      const oldMembers = state.projects[projIndex].members;
      const newAdditions = members.filter(mId => !oldMembers.includes(mId));

      state.projects[projIndex] = {
        ...state.projects[projIndex],
        name,
        description,
        dueDate,
        priority,
        members
      };

      // Notify new additions
      newAdditions.forEach(mId => {
        if (mId !== state.currentUser.id) {
          addNotification(mId, `You were added to project: "${name}"`, { view: 'board', projectId: projId });
        }
      });

      showToast('Project settings updated successfully!');
    }
  } else {
    // Create new project
    const newProjId = `proj-${Date.now()}`;
    const newProj = {
      id: newProjId,
      name,
      description,
      ownerId: state.currentUser.id,
      members,
      dueDate,
      priority,
      createdAt: new Date().toISOString().split('T')[0]
    };

    state.projects.push(newProj);

    // Notify members
    members.forEach(mId => {
      if (mId !== state.currentUser.id) {
        addNotification(mId, `You were added to project: "${name}"`, { view: 'board', projectId: newProjId });
      }
    });

    showToast('Project created successfully!');
  }

  saveStateToStorage();
  closeActiveModal();
  
  // Re-render views based on where we are
  if (state.activeView === 'board') {
    renderBoardView(state.activeProjectBoardId);
  } else {
    renderProjectsView();
  }
}

function openProjectSettingsFromBoard() {
  if (state.activeProjectBoardId) {
    openEditProjectModal(state.activeProjectBoardId);
  }
}

// ==========================================================================
// 8. PROJECT KANBAN BOARD & DRAG AND DROP CONTROLS
// ==========================================================================

function renderBoardView(projectId) {
  const proj = state.projects.find(p => p.id === projectId);
  if (!proj) {
    switchAppView('projects');
    return;
  }

  // Header Details
  document.getElementById('board-project-name').textContent = proj.name;
  document.getElementById('board-project-desc').textContent = proj.description;
  
  const priorityBadge = document.getElementById('board-project-priority-badge');
  priorityBadge.textContent = proj.priority;
  priorityBadge.className = `badge ${getPriorityBadgeClass(proj.priority)}`;

  // Render members avatars list in board header
  const headerAvatars = document.getElementById('board-member-avatars');
  headerAvatars.innerHTML = '';
  proj.members.forEach(mId => {
    const u = state.users.find(x => x.id === mId);
    if (u) {
      const span = document.createElement('span');
      span.className = 'avatar avatar-sm';
      span.style.backgroundColor = u.color;
      span.title = `${u.name} (${u.role})`;
      span.textContent = u.avatar;
      headerAvatars.appendChild(span);
    }
  });

  // Calculate project progress stats
  const projTasks = state.tasks.filter(t => t.projectId === projectId);
  const total = projTasks.length;
  const completed = projTasks.filter(t => t.status === 'done').length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  document.getElementById('board-progress-text').textContent = `${progress}%`;
  document.getElementById('board-progress-bar').style.width = `${progress}%`;

  // Initialize board search and filters dropdowns options
  populateBoardAssigneeFilter(proj.members);

  // Apply filters / Render cards in columns
  applyBoardFilters();
}

function populateBoardAssigneeFilter(memberIds) {
  const select = document.getElementById('board-filter-assignee');
  select.innerHTML = '<option value="all">All Assignees</option>';
  
  // Add option for Current User specifically
  const currentUserOpt = document.createElement('option');
  currentUserOpt.value = 'me';
  currentUserOpt.textContent = 'Assigned to Me';
  select.appendChild(currentUserOpt);

  memberIds.forEach(mId => {
    const u = state.users.find(x => x.id === mId);
    if (u && u.id !== state.currentUser.id) {
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = u.name;
      select.appendChild(opt);
    }
  });
}

function applyBoardFilters() {
  const projectId = state.activeProjectBoardId;
  if (!projectId) return;

  const searchQuery = document.getElementById('board-card-search').value.toLowerCase().trim();
  const priorityFilter = document.getElementById('board-filter-priority').value;
  const assigneeFilter = document.getElementById('board-filter-assignee').value;
  const duedateFilter = document.getElementById('board-filter-duedate').value;

  // Filter tasks corresponding to project
  let filteredTasks = state.tasks.filter(t => t.projectId === projectId);

  // Filter by search query (title or description)
  if (searchQuery) {
    filteredTasks = filteredTasks.filter(t => 
      t.title.toLowerCase().includes(searchQuery) || 
      t.description.toLowerCase().includes(searchQuery)
    );
  }

  // Filter by Priority
  if (priorityFilter !== 'all') {
    filteredTasks = filteredTasks.filter(t => t.priority === priorityFilter);
  }

  // Filter by Assignee
  if (assigneeFilter !== 'all') {
    if (assigneeFilter === 'me') {
      filteredTasks = filteredTasks.filter(t => t.assigneeId === state.currentUser.id);
    } else {
      filteredTasks = filteredTasks.filter(t => t.assigneeId === assigneeFilter);
    }
  }

  // Filter by Due Date
  if (duedateFilter !== 'all') {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    filteredTasks = filteredTasks.filter(t => {
      if (!t.dueDate) return duedateFilter === 'nodue';
      
      const due = new Date(t.dueDate);
      due.setHours(0, 0, 0, 0);
      const diffTime = due - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (duedateFilter === 'soon') {
        return diffDays >= 0 && diffDays <= 7;
      }
      if (duedateFilter === 'overdue') {
        return diffDays < 0 && t.status !== 'done';
      }
      return true;
    });
  }

  // Render cards in respective column blocks
  renderColumns(filteredTasks);
}

function resetBoardFilters() {
  document.getElementById('board-card-search').value = '';
  document.getElementById('board-filter-priority').value = 'all';
  document.getElementById('board-filter-assignee').value = 'all';
  document.getElementById('board-filter-duedate').value = 'all';
  applyBoardFilters();
}

function renderColumns(tasksList) {
  const colStatuses = ['todo', 'inprogress', 'review', 'done'];

  colStatuses.forEach(status => {
    const colTasks = tasksList.filter(t => t.status === status);
    const badge = document.getElementById(`badge-${status}`);
    const wrapper = document.getElementById(`cards-${status}`);
    
    // Update Badge Count
    if (badge) badge.textContent = colTasks.length;
    
    wrapper.innerHTML = '';

    if (colTasks.length === 0) {
      // Empty state visual inside column
      wrapper.innerHTML = `
        <div class="column-empty-indicator" style="padding: var(--space-md); text-align:center; font-size:0.75rem; color:var(--text-tertiary); border:1px dashed var(--border-color); border-radius: var(--radius-md);">
          No cards here
        </div>
      `;
    } else {
      colTasks.forEach(task => {
        const card = createTaskCardElement(task);
        wrapper.appendChild(card);
      });
    }
  });
}

function createTaskCardElement(task) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.setAttribute('draggable', 'true');
  card.setAttribute('data-id', task.id);
  card.setAttribute('onclick', `openTaskDetailsModal('${task.id}')`);

  // Drag listeners
  card.addEventListener('dragstart', handleDragStart);
  card.addEventListener('dragend', handleDragEnd);

  // Assignee details
  const assignee = state.users.find(u => u.id === task.assigneeId);
  const initials = assignee ? assignee.avatar : '??';
  const color = assignee ? assignee.color : 'var(--text-tertiary)';

  // Checklist counts
  const totalCheck = task.checklist ? task.checklist.length : 0;
  const completedCheck = task.checklist ? task.checklist.filter(c => c.completed).length : 0;
  const commentCount = task.comments ? task.comments.length : 0;

  // Due date formatting
  const today = new Date();
  today.setHours(0,0,0,0);
  const due = new Date(task.dueDate);
  due.setHours(0,0,0,0);
  const isOverdue = due < today && task.status !== 'done';
  const dateFormatted = new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  // Build HTML Content
  card.innerHTML = `
    <div class="task-card-title">${task.title}</div>
    ${task.description ? `<p class="task-card-desc">${task.description}</p>` : ''}
    
    <div class="task-card-badges">
      <span class="badge ${getPriorityBadgeClass(task.priority)}">${task.priority}</span>
    </div>

    <div class="task-card-meta">
      <div class="task-meta-left">
        ${totalCheck > 0 ? `
          <div class="task-meta-item" title="Checklist progress">
            <i class="fa-regular fa-square-check"></i> <span>${completedCheck}/${totalCheck}</span>
          </div>
        ` : ''}
        ${commentCount > 0 ? `
          <div class="task-meta-item" title="Comments count">
            <i class="fa-regular fa-comments"></i> <span>${commentCount}</span>
          </div>
        ` : ''}
        <div class="task-date-badge ${isOverdue ? 'overdue' : ''}" title="Due Date">
          <i class="fa-regular fa-calendar"></i> <span>${dateFormatted}</span>
        </div>
      </div>
      <span class="avatar avatar-xs" style="background-color: ${color}" title="${assignee ? assignee.name : 'Unassigned'}">${initials}</span>
    </div>
  `;

  return card;
}

// ==========================================================================
// 8.1 DRAG AND DROP LOGIC (HTML5 DRAG & DROP)
// ==========================================================================

let draggedCard = null;

function handleDragStart(event) {
  draggedCard = this;
  this.classList.add('dragging');
  // Pass card ID to dataTransfer
  event.dataTransfer.setData('text/plain', this.getAttribute('data-id'));
  event.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd() {
  this.classList.remove('dragging');
  draggedCard = null;
}

function allowDrop(event) {
  event.preventDefault();
}

function dragEnter(event) {
  event.preventDefault();
  // Highlight target column
  const col = event.currentTarget;
  col.classList.add('drag-over');
}

function dragLeave(event) {
  const col = event.currentTarget;
  col.classList.remove('drag-over');
}

function handleDrop(event) {
  event.preventDefault();
  const col = event.currentTarget;
  col.classList.remove('drag-over');

  const taskId = event.dataTransfer.getData('text/plain');
  const targetStatus = col.getAttribute('data-status');

  const taskIndex = state.tasks.findIndex(t => t.id === taskId);
  if (taskIndex > -1 && state.tasks[taskIndex].status !== targetStatus) {
    const oldStatus = state.tasks[taskIndex].status;
    state.tasks[taskIndex].status = targetStatus;

    // Trigger Notification/Toast
    const formattedStatus = targetStatus === 'inprogress' ? 'In Progress' : targetStatus === 'todo' ? 'To Do' : targetStatus.charAt(0).toUpperCase() + targetStatus.slice(1);
    showToast(`Task moved to "${formattedStatus}"`);

    // If status updated to done, trigger success celebration notification to owner
    if (targetStatus === 'done') {
      const proj = state.projects.find(p => p.id === state.tasks[taskIndex].projectId);
      if (proj && proj.ownerId !== state.currentUser.id) {
        addNotification(proj.ownerId, `${state.currentUser.name} completed task: "${state.tasks[taskIndex].title}"`, { view: 'board', projectId: proj.id, taskId });
      }
    }

    saveStateToStorage();
    renderBoardView(state.activeProjectBoardId);
  }
}

// ==========================================================================
// 9. TASK MODALS & DETAILS POPUPS CONTROLLER
// ==========================================================================

function openCreateTaskModal() {
  const projectId = state.activeProjectBoardId;
  if (!projectId) return;

  const proj = state.projects.find(p => p.id === projectId);
  if (!proj) return;

  document.getElementById('task-modal-title').textContent = 'Create New Task';
  document.getElementById('task-modal-id').value = '';
  document.getElementById('task-modal-project-id').value = projectId;
  document.getElementById('task-modal-form').reset();

  // Populate Assignee Select
  const assigneeSelect = document.getElementById('task-assignee');
  assigneeSelect.innerHTML = '<option value="" disabled selected>Select Assignee</option>';
  proj.members.forEach(mId => {
    const u = state.users.find(x => x.id === mId);
    if (u) {
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = u.name;
      assigneeSelect.appendChild(opt);
    }
  });

  document.getElementById('task-modal-submit-btn').textContent = 'Create Task';
  openModal('modal-task');
}

function handleTaskSubmit(event) {
  event.preventDefault();
  const taskId = document.getElementById('task-modal-id').value;
  const projectId = document.getElementById('task-modal-project-id').value;
  const title = document.getElementById('task-title').value.trim();
  const description = document.getElementById('task-desc').value.trim();
  const assigneeId = document.getElementById('task-assignee').value;
  const priority = document.getElementById('task-priority').value;
  const dueDate = document.getElementById('task-duedate').value;
  const status = document.getElementById('task-status').value;

  if (taskId) {
    // Edit existing task
    const idx = state.tasks.findIndex(t => t.id === taskId);
    if (idx > -1) {
      const oldAssignee = state.tasks[idx].assigneeId;

      state.tasks[idx] = {
        ...state.tasks[idx],
        title,
        description,
        assigneeId,
        priority,
        dueDate,
        status
      };

      // Notify new assignee if changed
      if (assigneeId !== oldAssignee && assigneeId !== state.currentUser.id) {
        addNotification(assigneeId, `You were assigned a task: "${title}"`, { view: 'board', projectId, taskId });
      }

      showToast('Task updated successfully!');
    }
  } else {
    // Create new task
    const newTaskId = `tsk-${Date.now()}`;
    const newTask = {
      id: newTaskId,
      projectId,
      title,
      description,
      assigneeId,
      priority,
      status,
      dueDate,
      createdAt: new Date().toISOString().split('T')[0],
      checklist: [],
      comments: []
    };

    state.tasks.push(newTask);

    // Notify assignee
    if (assigneeId !== state.currentUser.id) {
      addNotification(assigneeId, `You were assigned a new task: "${title}"`, { view: 'board', projectId, taskId: newTaskId });
    }

    showToast('Task created successfully!');
  }

  saveStateToStorage();
  closeActiveModal();
  
  // Re-render board
  renderBoardView(projectId);
}

// --------------------------------------------------------------------------
// 9.1 TASK DETAILS OVERLAY PANEL (CHECKLIST & COMMENTS)
// --------------------------------------------------------------------------
let activeDetailTaskId = null;

function openTaskDetailsModal(taskId) {
  const task = state.tasks.find(t => t.id === taskId);
  if (!task) return;

  activeDetailTaskId = taskId;
  
  const proj = state.projects.find(p => p.id === task.projectId);
  const projName = proj ? proj.name : 'Unknown';

  // Badges
  document.getElementById('detail-task-project-badge').textContent = projName;
  
  const priorityBadge = document.getElementById('detail-task-priority-badge');
  priorityBadge.textContent = task.priority;
  priorityBadge.className = `badge ${getPriorityBadgeClass(task.priority)}`;
  
  const statusBadge = document.getElementById('detail-task-status-badge');
  const formattedStatus = task.status === 'inprogress' ? 'In Progress' : task.status.toUpperCase();
  statusBadge.textContent = formattedStatus;
  statusBadge.className = `badge ${getBadgeClassForStatus(task.status)}`;

  // Header Details fields
  document.getElementById('detail-task-title').textContent = task.title;
  document.getElementById('detail-task-desc').textContent = task.description || 'No description provided for this task.';

  // Due Date
  const dateFormatted = new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  document.getElementById('detail-task-due-text').textContent = dateFormatted;

  // Created date
  const createdDate = new Date(task.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  document.getElementById('detail-task-created-text').textContent = createdDate;

  // Assignee rendering
  const assignee = state.users.find(u => u.id === task.assigneeId);
  const assigneeRow = document.getElementById('detail-task-assignee-row');
  if (assignee) {
    assigneeRow.innerHTML = `
      <span class="avatar avatar-sm" style="background-color: ${assignee.color}">${assignee.avatar}</span>
      <span>${assignee.name}</span>
    `;
  } else {
    assigneeRow.innerHTML = `
      <span class="avatar avatar-sm" style="background-color: var(--text-tertiary)">?</span>
      <span>Unassigned</span>
    `;
  }

  // Load avatar in comment input row
  document.getElementById('detail-comment-user-avatar').textContent = state.currentUser.avatar;
  document.getElementById('detail-comment-user-avatar').style.backgroundColor = state.currentUser.color;

  // Load checklist items
  renderTaskChecklist(task);

  // Load comments list
  renderTaskComments(task);

  openModal('modal-task-details');
}

function getBadgeClassForStatus(status) {
  if (status === 'todo') return 'badge-red';
  if (status === 'inprogress') return 'badge-amber';
  if (status === 'review') return 'badge-blue';
  if (status === 'done') return 'badge-emerald';
  return 'badge-indigo';
}

function renderTaskChecklist(task) {
  const container = document.getElementById('detail-checklist-items');
  container.innerHTML = '';

  const list = task.checklist || [];
  const total = list.length;
  const completed = list.filter(c => c.completed).length;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Update Checklist progress labels
  document.getElementById('detail-checklist-progress-text').textContent = `${progressPercent}%`;
  document.getElementById('detail-checklist-progress-bar').style.width = `${progressPercent}%`;

  if (list.length === 0) {
    container.innerHTML = `
      <div style="font-size:0.75rem; color:var(--text-tertiary); padding: 4px 0;">No checklist items added.</div>
    `;
    return;
  }

  list.forEach(item => {
    const row = document.createElement('div');
    row.className = `checklist-item ${item.completed ? 'completed' : ''}`;
    row.innerHTML = `
      <div class="checklist-item-left">
        <label class="checkbox-container">
          <input type="checkbox" ${item.completed ? 'checked' : ''} onchange="toggleChecklistItem('${task.id}', '${item.id}')">
          <span class="checkmark"></span>
          <span>${item.text}</span>
        </label>
      </div>
      <button class="btn-chk-delete" onclick="deleteChecklistItem('${task.id}', '${item.id}')"><i class="fa-regular fa-trash-can"></i></button>
    `;
    container.appendChild(row);
  });
}

function handleAddChecklistItem(event) {
  event.preventDefault();
  const input = document.getElementById('checklist-new-item-text');
  const text = input.value.trim();
  if (!text || !activeDetailTaskId) return;

  const taskIndex = state.tasks.findIndex(t => t.id === activeDetailTaskId);
  if (taskIndex > -1) {
    if (!state.tasks[taskIndex].checklist) {
      state.tasks[taskIndex].checklist = [];
    }

    const newItem = {
      id: `chk-${Date.now()}`,
      text,
      completed: false
    };

    state.tasks[taskIndex].checklist.push(newItem);
    
    saveStateToStorage();
    renderTaskChecklist(state.tasks[taskIndex]);
    
    // Reset board layout counts
    if (state.activeProjectBoardId) {
      renderBoardView(state.activeProjectBoardId);
    }

    input.value = '';
    showToast('Checklist item added!');
  }
}

function toggleChecklistItem(taskId, itemId) {
  const taskIndex = state.tasks.findIndex(t => t.id === taskId);
  if (taskIndex > -1) {
    const itemIndex = state.tasks[taskIndex].checklist.findIndex(c => c.id === itemId);
    if (itemIndex > -1) {
      const isChecked = state.tasks[taskIndex].checklist[itemIndex].completed;
      state.tasks[taskIndex].checklist[itemIndex].completed = !isChecked;

      saveStateToStorage();
      renderTaskChecklist(state.tasks[taskIndex]);

      if (state.activeProjectBoardId) {
        renderBoardView(state.activeProjectBoardId);
      }
    }
  }
}

function deleteChecklistItem(taskId, itemId) {
  const taskIndex = state.tasks.findIndex(t => t.id === taskId);
  if (taskIndex > -1) {
    state.tasks[taskIndex].checklist = state.tasks[taskIndex].checklist.filter(c => c.id !== itemId);
    
    saveStateToStorage();
    renderTaskChecklist(state.tasks[taskIndex]);

    if (state.activeProjectBoardId) {
      renderBoardView(state.activeProjectBoardId);
    }
    showToast('Checklist item deleted.', 'info');
  }
}

// --------------------------------------------------------------------------
// 9.2 DISCUSSION & COMMENTS STREAMS CONTROLLERS
// --------------------------------------------------------------------------

function renderTaskComments(task) {
  const stream = document.getElementById('detail-comments-stream');
  const emptyState = document.getElementById('detail-comments-empty-state');
  
  stream.innerHTML = '';
  const comments = task.comments || [];

  if (comments.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  
  comments.forEach(comment => {
    const user = state.users.find(u => u.id === comment.userId);
    const name = user ? user.name : 'Unknown User';
    const avatar = user ? user.avatar : '??';
    const avatarColor = user ? user.color : 'var(--text-tertiary)';

    const isOwnComment = comment.userId === state.currentUser.id;

    const el = document.createElement('div');
    el.className = 'comment-item';
    el.innerHTML = `
      <div class="avatar avatar-sm" style="background-color: ${avatarColor}">${avatar}</div>
      <div class="comment-content-box">
        <div class="comment-header">
          <span class="comment-author-name">${name}</span>
          <div>
            <span class="comment-time">${formatRelativeTime(comment.timestamp)}</span>
            ${isOwnComment ? `<button class="btn-comment-delete" onclick="deleteComment('${task.id}', '${comment.id}')" title="Delete comment"><i class="fa-regular fa-trash-can"></i></button>` : ''}
          </div>
        </div>
        <p class="comment-text">${comment.text}</p>
      </div>
    `;
    stream.appendChild(el);
  });

  // Scroll stream to bottom
  stream.scrollTop = stream.scrollHeight;
}

function handleAddComment(event) {
  event.preventDefault();
  const textarea = document.getElementById('comment-new-text');
  const text = textarea.value.trim();
  if (!text || !activeDetailTaskId) return;

  const taskIndex = state.tasks.findIndex(t => t.id === activeDetailTaskId);
  if (taskIndex > -1) {
    if (!state.tasks[taskIndex].comments) {
      state.tasks[taskIndex].comments = [];
    }

    const newComment = {
      id: `com-${Date.now()}`,
      userId: state.currentUser.id,
      text,
      timestamp: Date.now()
    };

    state.tasks[taskIndex].comments.push(newComment);
    
    // Notify task assignee if someone else comments on their task
    const taskAssignee = state.tasks[taskIndex].assigneeId;
    if (taskAssignee !== state.currentUser.id) {
      addNotification(taskAssignee, `${state.currentUser.name} commented on your task: "${state.tasks[taskIndex].title}"`, { view: 'board', projectId: state.tasks[taskIndex].projectId, taskId: activeDetailTaskId });
    }

    saveStateToStorage();
    renderTaskComments(state.tasks[taskIndex]);
    
    if (state.activeProjectBoardId) {
      renderBoardView(state.activeProjectBoardId);
    }

    textarea.value = '';
    showToast('Comment posted!');
  }
}

function deleteComment(taskId, commentId) {
  const taskIndex = state.tasks.findIndex(t => t.id === taskId);
  if (taskIndex > -1) {
    state.tasks[taskIndex].comments = state.tasks[taskIndex].comments.filter(c => c.id !== commentId);
    
    saveStateToStorage();
    renderTaskComments(state.tasks[taskIndex]);

    if (state.activeProjectBoardId) {
      renderBoardView(state.activeProjectBoardId);
    }
    showToast('Comment deleted.', 'info');
  }
}

// Convert absolute millis timestamp to relative string "Just now", "5m ago"
function formatRelativeTime(timestamp) {
  const diff = Date.now() - timestamp;
  
  const sec = 1000;
  const min = 60 * sec;
  const hour = 60 * min;
  const day = 24 * hour;

  if (diff < min) return 'Just now';
  if (diff < hour) return `${Math.floor(diff / min)}m ago`;
  if (diff < day) return `${Math.floor(diff / hour)}h ago`;
  
  return new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// --------------------------------------------------------------------------
// 9.3 EDIT & DELETE TASK TRIGGERS INSIDE DETAIL PANEL
// --------------------------------------------------------------------------

function triggerEditTaskFromDetails() {
  if (!activeDetailTaskId) return;
  const task = state.tasks.find(t => t.id === activeDetailTaskId);
  if (!task) return;

  const proj = state.projects.find(p => p.id === task.projectId);
  if (!proj) return;

  // Pre-fill Edit modal elements
  document.getElementById('task-modal-title').textContent = 'Edit Task Details';
  document.getElementById('task-modal-id').value = task.id;
  document.getElementById('task-modal-project-id').value = task.projectId;
  document.getElementById('task-title').value = task.title;
  document.getElementById('task-desc').value = task.description;
  document.getElementById('task-priority').value = task.priority;
  document.getElementById('task-duedate').value = task.dueDate;
  document.getElementById('task-status').value = task.status;

  // Populate Assignee Select
  const assigneeSelect = document.getElementById('task-assignee');
  assigneeSelect.innerHTML = '';
  proj.members.forEach(mId => {
    const u = state.users.find(x => x.id === mId);
    if (u) {
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = u.name;
      if (u.id === task.assigneeId) opt.selected = true;
      assigneeSelect.appendChild(opt);
    }
  });

  document.getElementById('task-modal-submit-btn').textContent = 'Save Changes';
  
  // Swap overlays smoothly
  closeActiveModal();
  setTimeout(() => {
    openModal('modal-task');
  }, 100);
}

function triggerDeleteTaskFromDetails() {
  if (!activeDetailTaskId) return;
  
  if (confirm('Are you sure you want to permanently delete this task?')) {
    const task = state.tasks.find(t => t.id === activeDetailTaskId);
    const projectId = task ? task.projectId : null;

    state.tasks = state.tasks.filter(t => t.id !== activeDetailTaskId);
    
    saveStateToStorage();
    closeActiveModal();
    showToast('Task deleted successfully.', 'warning');

    if (projectId) {
      renderBoardView(projectId);
    }
  }
}

// ==========================================================================
// 10. MY PERSONAL ASSIGNED TASKS VIEW LAYOUT
// ==========================================================================

function renderMyTasksView() {
  const searchQuery = document.getElementById('my-tasks-search').value.toLowerCase().trim();
  const statusFilter = document.getElementById('my-tasks-status-filter').value;
  const priorityFilter = document.getElementById('my-tasks-priority-filter').value;

  const tbody = document.getElementById('my-tasks-table-body');
  const emptyState = document.getElementById('my-tasks-empty-state');
  
  tbody.innerHTML = '';

  // Get tasks assigned to current user
  let filtered = state.tasks.filter(t => t.assigneeId === state.currentUser.id);

  // Apply search query filter
  if (searchQuery) {
    filtered = filtered.filter(t => t.title.toLowerCase().includes(searchQuery));
  }

  // Apply status filter
  if (statusFilter !== 'all') {
    filtered = filtered.filter(t => t.status === statusFilter);
  }

  // Apply priority filter
  if (priorityFilter !== 'all') {
    filtered = filtered.filter(t => t.priority === priorityFilter);
  }

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  filtered.forEach(task => {
    const proj = state.projects.find(p => p.id === task.projectId);
    const projName = proj ? proj.name : 'Unknown Project';

    const tr = document.createElement('tr');
    tr.style.cursor = 'pointer';
    tr.setAttribute('onclick', `openTaskDetailsModal('${task.id}')`);

    const dateFormatted = new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const formattedStatus = task.status === 'inprogress' ? 'In Progress' : task.status.toUpperCase();

    tr.innerHTML = `
      <td><strong>${task.title}</strong></td>
      <td>${projName}</td>
      <td><span class="badge ${getPriorityBadgeClass(task.priority)}">${task.priority}</span></td>
      <td>${dateFormatted}</td>
      <td><span class="badge ${getBadgeClassForStatus(task.status)}">${formattedStatus}</span></td>
      <td>
        <button class="btn btn-secondary btn-xs" onclick="event.stopPropagation(); openTaskDetailsModal('${task.id}')">View</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// ==========================================================================
// 11. DYNAMIC PROJECTS CALENDAR CONTROLLERS
// ==========================================================================

let activeCalendarDate = new Date();

function renderCalendarView() {
  const monthLabel = document.getElementById('calendar-month-label');
  const monthWrapper = document.getElementById('calendar-month-wrapper');
  const weekWrapper = document.getElementById('calendar-week-wrapper');
  const listWrapper = document.getElementById('calendar-list-wrapper');

  // Month label text
  const options = { month: 'long', year: 'numeric' };
  monthLabel.textContent = activeCalendarDate.toLocaleDateString('en-US', options);

  if (state.calendarLayout === 'month') {
    monthWrapper.classList.remove('hidden');
    weekWrapper.classList.add('hidden');
    listWrapper.classList.add('hidden');
    generateMonthCalendar();
  } else if (state.calendarLayout === 'week') {
    monthWrapper.classList.add('hidden');
    weekWrapper.classList.remove('hidden');
    listWrapper.classList.add('hidden');
    generateWeekCalendar();
  } else if (state.calendarLayout === 'list') {
    monthWrapper.classList.add('hidden');
    weekWrapper.classList.add('hidden');
    listWrapper.classList.remove('hidden');
    generateListCalendar();
  }
}

function switchCalendarLayout(layout) {
  state.calendarLayout = layout;
  
  // Update Buttons Active States
  document.getElementById('btn-cal-month').classList.toggle('active', layout === 'month');
  document.getElementById('btn-cal-week').classList.toggle('active', layout === 'week');
  document.getElementById('btn-cal-list').classList.toggle('active', layout === 'list');
  
  renderCalendarView();
}

function navigateCalendar(direction) {
  if (state.calendarLayout === 'month' || state.calendarLayout === 'list') {
    // Add/subtract month
    activeCalendarDate.setMonth(activeCalendarDate.getMonth() + direction);
  } else {
    // Add/subtract week (7 days)
    activeCalendarDate.setDate(activeCalendarDate.getDate() + (direction * 7));
  }
  renderCalendarView();
}

function setCalendarToday() {
  activeCalendarDate = new Date();
  renderCalendarView();
}

// --------------------------------------------------------------------------
// 11.1 MONTH GRID CALCULATION
// --------------------------------------------------------------------------
function generateMonthCalendar() {
  const grid = document.getElementById('calendar-days-grid');
  grid.innerHTML = '';

  const year = activeCalendarDate.getFullYear();
  const month = activeCalendarDate.getMonth();

  // First day of target month
  const firstDayIndex = new Date(year, month, 1).getDay();
  // Total days in target month
  const totalDays = new Date(year, month + 1, 0).getDate();
  // Total days in preceding month
  const prevTotalDays = new Date(year, month, 0).getDate();

  // Tasks in project scope
  const myProjectIds = state.projects.filter(p => p.members.includes(state.currentUser.id)).map(p => p.id);
  const calendarTasks = state.tasks.filter(t => myProjectIds.includes(t.projectId));

  // Render preceding month padding cells
  for (let i = firstDayIndex; i > 0; i--) {
    const day = prevTotalDays - i + 1;
    const cell = document.createElement('div');
    cell.className = 'calendar-day-cell other-month';
    cell.innerHTML = `<span class="calendar-day-number">${day}</span>`;
    grid.appendChild(cell);
  }

  // Render active month cells
  const today = new Date();
  for (let day = 1; day <= totalDays; day++) {
    const cell = document.createElement('div');
    
    // Check if cell matches Today date
    const cellDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
    
    cell.className = `calendar-day-cell ${isToday ? 'today' : ''}`;
    
    // Find deadlines matching date
    const dayTasks = calendarTasks.filter(t => t.dueDate === cellDateStr);

    let eventsHtml = '';
    dayTasks.forEach(task => {
      let colorClass = 'bg-indigo';
      if (task.priority === 'High') colorClass = 'bg-amber';
      if (task.priority === 'Urgent') colorClass = 'bg-red';
      if (task.status === 'done') colorClass = 'bg-emerald';

      eventsHtml += `
        <div class="calendar-event-tag ${colorClass}" onclick="event.stopPropagation(); openTaskDetailsModal('${task.id}')" title="${task.title}">
          ${task.title}
        </div>
      `;
    });

    cell.innerHTML = `
      <span class="calendar-day-number">${day}</span>
      <div class="calendar-day-events">${eventsHtml}</div>
    `;

    // Make cell clickable to create task on that day
    cell.setAttribute('onclick', `triggerCalendarCellQuickAdd('${cellDateStr}')`);

    grid.appendChild(cell);
  }

  // Pad remaining days of week for grid formatting
  const totalCellsRendered = firstDayIndex + totalDays;
  const remainingCells = 42 - totalCellsRendered; // Maintain standard 6 row calendar
  for (let i = 1; i <= remainingCells; i++) {
    const cell = document.createElement('div');
    cell.className = 'calendar-day-cell other-month';
    cell.innerHTML = `<span class="calendar-day-number">${i}</span>`;
    grid.appendChild(cell);
  }
}

function triggerCalendarCellQuickAdd(dateStr) {
  // Check if user is part of at least one project
  const myProjects = state.projects.filter(p => p.members.includes(state.currentUser.id));
  if (myProjects.length === 0) {
    showToast('Create a project from Projects Tab first before scheduling tasks.', 'warning');
    return;
  }

  // Choose the first available project to quick add task
  state.activeProjectBoardId = myProjects[0].id;
  openCreateTaskModal();
  document.getElementById('task-duedate').value = dateStr;
}

// --------------------------------------------------------------------------
// 11.2 WEEK & LIST VIEW LAYOUT
// --------------------------------------------------------------------------

function generateWeekCalendar() {
  const header = document.getElementById('calendar-week-header');
  const body = document.getElementById('calendar-week-body');
  
  header.innerHTML = '';
  body.innerHTML = '';

  const dayOfWeek = activeCalendarDate.getDay();
  
  // Calculate start of current week (Sunday)
  const startOfWeek = new Date(activeCalendarDate);
  startOfWeek.setDate(activeCalendarDate.getDate() - dayOfWeek);

  const myProjectIds = state.projects.filter(p => p.members.includes(state.currentUser.id)).map(p => p.id);
  const calendarTasks = state.tasks.filter(t => myProjectIds.includes(t.projectId));

  const weekDayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let i = 0; i < 7; i++) {
    const currentDay = new Date(startOfWeek);
    currentDay.setDate(startOfWeek.getDate() + i);

    const year = currentDay.getFullYear();
    const month = currentDay.getMonth();
    const dateNum = currentDay.getDate();
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dateNum).padStart(2, '0')}`;

    // Render Headers
    const hdrCell = document.createElement('div');
    hdrCell.className = 'week-day-hdr';
    hdrCell.innerHTML = `
      <span class="week-day-hdr-label">${weekDayLabels[i]}</span>
      <span class="week-day-hdr-num">${dateNum}</span>
    `;
    header.appendChild(hdrCell);

    // Render Body Cells
    const bodyCell = document.createElement('div');
    bodyCell.className = 'calendar-week-cell';

    // Find deadlines
    const dayTasks = calendarTasks.filter(t => t.dueDate === dateStr);
    
    dayTasks.forEach(task => {
      let colorClass = 'bg-indigo';
      if (task.priority === 'High') colorClass = 'bg-amber';
      if (task.priority === 'Urgent') colorClass = 'bg-red';
      if (task.status === 'done') colorClass = 'bg-emerald';

      const tag = document.createElement('div');
      tag.className = `calendar-event-tag ${colorClass}`;
      tag.textContent = task.title;
      tag.title = task.title;
      tag.setAttribute('onclick', `openTaskDetailsModal('${task.id}')`);
      bodyCell.appendChild(tag);
    });

    bodyCell.setAttribute('onclick', `triggerCalendarCellQuickAdd('${dateStr}')`);
    body.appendChild(bodyCell);
  }
}

function generateListCalendar() {
  const container = document.getElementById('calendar-list-events');
  const emptyState = document.getElementById('calendar-list-empty-state');
  
  container.innerHTML = '';

  const myProjectIds = state.projects.filter(p => p.members.includes(state.currentUser.id)).map(p => p.id);
  
  // Get tasks for active calendar month
  const year = activeCalendarDate.getFullYear();
  const month = activeCalendarDate.getMonth();
  
  let monthTasks = state.tasks.filter(t => {
    if (!t.dueDate || !myProjectIds.includes(t.projectId)) return false;
    const due = new Date(t.dueDate);
    return due.getFullYear() === year && due.getMonth() === month;
  });

  // Sort tasks chronologically by due date
  monthTasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  if (monthTasks.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  monthTasks.forEach(task => {
    const proj = state.projects.find(p => p.id === task.projectId);
    const projName = proj ? proj.name : 'Unknown Project';

    const itemDate = new Date(task.dueDate);
    const dayNum = itemDate.getDate();
    const dayName = itemDate.toLocaleDateString('en-US', { weekday: 'short' });

    const el = document.createElement('div');
    el.className = 'calendar-list-item';
    el.setAttribute('onclick', `openTaskDetailsModal('${task.id}')`);
    
    el.innerHTML = `
      <div class="list-item-date">
        <span class="list-item-day-num">${dayNum}</span>
        <span class="list-item-day-name">${dayName}</span>
      </div>
      <div class="list-item-details">
        <h4>${task.title}</h4>
        <p>Project: ${projName} • Assignee: ${state.users.find(u => u.id === task.assigneeId)?.name || 'Unassigned'}</p>
      </div>
      <span class="badge ${getPriorityBadgeClass(task.priority)}">${task.priority}</span>
    `;

    container.appendChild(el);
  });
}

// ==========================================================================
// 12. TEAM MEMBERS SECTION & INVITATIONS
// ==========================================================================

function renderTeamMembersView() {
  const container = document.getElementById('members-grid-container');
  container.innerHTML = '';

  state.users.forEach(member => {
    // Count active projects member is added to
    const memberProjects = state.projects.filter(p => p.members.includes(member.id));
    const activeTasks = state.tasks.filter(t => t.assigneeId === member.id && t.status !== 'done');

    const card = document.createElement('div');
    card.className = 'member-card';

    card.innerHTML = `
      <div class="avatar avatar-xl" style="background-color: ${member.color}">${member.avatar}</div>
      <div class="member-card-details">
        <h3>${member.name}</h3>
        <p>${member.role}</p>
        <span class="badge badge-indigo">${member.email}</span>
      </div>
      <div class="member-card-stats">
        <div class="member-stat-item">
          <span class="member-stat-num">${memberProjects.length}</span>
          <span class="member-stat-label">Projects</span>
        </div>
        <div class="member-stat-item">
          <span class="member-stat-num">${activeTasks.length}</span>
          <span class="member-stat-label">Active Tasks</span>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function openInviteMemberModal() {
  document.getElementById('invite-modal-form').reset();
  openModal('modal-invite');
}

function handleInviteSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('invite-name').value.trim();
  const email = document.getElementById('invite-email').value.trim();
  const role = document.getElementById('invite-role').value;

  // Duplicate Check
  const duplicate = state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (duplicate) {
    showToast('A member with this email is already in the workspace.', 'warning');
    closeActiveModal();
    return;
  }

  // Create mock member
  const colors = ['#4f46e5', '#10b981', '#ec4899', '#f97316', '#06b6d4', '#8b5cf6'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  const newMember = {
    id: `usr-${Date.now()}`,
    name,
    email,
    password: 'password', // default mock password
    role,
    avatar: initials,
    color: randomColor
  };

  state.users.push(newMember);
  saveStateToStorage();
  
  showToast(`Mock invitation sent successfully to ${name}!`);
  closeActiveModal();
  
  renderTeamMembersView();
}

// ==========================================================================
// 13. ALERTS & NOTIFICATIONS ENGINE
// ==========================================================================

function addNotification(userId, text, link = null) {
  const noti = {
    id: `nt-${Date.now()}`,
    userId,
    text,
    read: false,
    timestamp: Date.now(),
    link
  };

  state.notifications.unshift(noti);
  saveStateToStorage();

  // If notifying the active logged-in user, update layout badges in real-time
  if (state.currentUser && userId === state.currentUser.id) {
    updateNotificationsBadge();
    showToast(text, 'info');
  }
}

function updateNotificationsBadge() {
  if (!state.currentUser) return;
  
  const myNotifications = state.notifications.filter(n => n.userId === state.currentUser.id);
  const unreadCount = myNotifications.filter(n => !n.read).length;
  
  const badge = document.getElementById('bell-badge');
  if (unreadCount > 0) {
    badge.textContent = unreadCount;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function toggleNotificationsDropdown(event) {
  event.stopPropagation();
  const dropdown = document.getElementById('notifications-dropdown');
  dropdown.classList.toggle('hidden');
  
  if (!dropdown.classList.contains('hidden')) {
    renderNotificationsDropdownList();
  }
}

function renderNotificationsDropdownList() {
  const list = document.getElementById('notifications-list');
  list.innerHTML = '';

  const myNotifications = state.notifications.filter(n => n.userId === state.currentUser.id);

  if (myNotifications.length === 0) {
    list.innerHTML = `
      <div style="padding: var(--space-md); text-align:center; color:var(--text-secondary); font-size:0.8125rem;">
        No notifications.
      </div>
    `;
    return;
  }

  myNotifications.forEach(noti => {
    const item = document.createElement('div');
    item.className = `noti-item ${noti.read ? '' : 'unread'}`;
    
    // Set notification click redirect
    if (noti.link) {
      item.setAttribute('onclick', `handleNotificationClick('${noti.id}', '${noti.link.view}', '${noti.link.projectId}', '${noti.link.taskId || ''}')`);
    } else {
      item.setAttribute('onclick', `markSingleNotificationRead('${noti.id}')`);
    }

    item.innerHTML = `
      <div>${noti.text}</div>
      <span class="noti-time">${formatRelativeTime(noti.timestamp)}</span>
    `;

    list.appendChild(item);
  });
}

function handleNotificationClick(notiId, view, projectId, taskId = '') {
  // Mark read
  const idx = state.notifications.findIndex(n => n.id === notiId);
  if (idx > -1) {
    state.notifications[idx].read = true;
    saveStateToStorage();
    updateNotificationsBadge();
  }

  // Hide dropdown
  document.getElementById('notifications-dropdown').classList.add('hidden');

  // Route page
  if (view === 'board') {
    switchAppView('board', projectId);
    if (taskId) {
      setTimeout(() => {
        openTaskDetailsModal(taskId);
      }, 300);
    }
  }
}

function markSingleNotificationRead(notiId) {
  const idx = state.notifications.findIndex(n => n.id === notiId);
  if (idx > -1) {
    state.notifications[idx].read = true;
    saveStateToStorage();
    updateNotificationsBadge();
    renderNotificationsDropdownList();
  }
}

function markAllNotificationsRead(event) {
  event.stopPropagation();
  state.notifications.forEach(n => {
    if (n.userId === state.currentUser.id) {
      n.read = true;
    }
  });

  saveStateToStorage();
  updateNotificationsBadge();
  renderNotificationsDropdownList();
  showToast('All notifications marked as read.');
}

// Close notifications dropdown if user clicks outside
window.addEventListener('click', () => {
  const dropdown = document.getElementById('notifications-dropdown');
  if (dropdown) dropdown.classList.add('hidden');
});

// ==========================================================================
// 14. SEARCH (GLOBAL SEARCH SYSTEM ENGINE)
// ==========================================================================

function handleGlobalSearch(query) {
  const dropdown = document.getElementById('search-results-dropdown');
  const clearBtn = document.getElementById('search-clear-btn');
  
  const text = query.toLowerCase().trim();
  
  if (!text) {
    dropdown.classList.add('hidden');
    clearBtn.classList.add('hidden');
    return;
  }

  clearBtn.classList.remove('hidden');
  dropdown.classList.remove('hidden');

  // Filter projects user is member of
  const myProjects = state.projects.filter(p => p.members.includes(state.currentUser.id));
  const myProjectIds = myProjects.map(p => p.id);

  // Search categories targets
  const matchProjects = myProjects.filter(p => p.name.toLowerCase().includes(text) || p.description.toLowerCase().includes(text));
  
  const matchTasks = state.tasks.filter(t => 
    myProjectIds.includes(t.projectId) && 
    (t.title.toLowerCase().includes(text) || (t.description && t.description.toLowerCase().includes(text)))
  );

  const matchMembers = state.users.filter(u => u.name.toLowerCase().includes(text) || u.email.toLowerCase().includes(text));

  // Build Results Dropdown markup
  dropdown.innerHTML = '';

  let totalMatches = 0;

  // Render projects
  if (matchProjects.length > 0) {
    const cat = document.createElement('div');
    cat.className = 'search-category';
    cat.innerHTML = '<div class="search-cat-title">Projects</div>';
    
    matchProjects.forEach(p => {
      totalMatches++;
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.setAttribute('onclick', `switchAppView('board', '${p.id}'); clearGlobalSearch()`);
      item.innerHTML = `
        <div class="search-result-main">
          <span class="search-result-title">${p.name}</span>
          <span class="search-result-sub">Priority: ${p.priority}</span>
        </div>
        <i class="fa-solid fa-folder-open text-indigo"></i>
      `;
      cat.appendChild(item);
    });
    dropdown.appendChild(cat);
  }

  // Render tasks
  if (matchTasks.length > 0) {
    const cat = document.createElement('div');
    cat.className = 'search-category';
    cat.innerHTML = '<div class="search-cat-title">Tasks</div>';

    matchTasks.forEach(t => {
      totalMatches++;
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.setAttribute('onclick', `switchAppView('board', '${t.projectId}'); setTimeout(() => openTaskDetailsModal('${t.id}'), 200); clearGlobalSearch()`);
      
      const proj = state.projects.find(p => p.id === t.projectId);

      item.className = 'search-result-item';
      item.innerHTML = `
        <div class="search-result-main">
          <span class="search-result-title">${t.title}</span>
          <span class="search-result-sub">Project: ${proj ? proj.name : 'Unknown'} • Status: ${t.status.toUpperCase()}</span>
        </div>
        <i class="fa-solid fa-list-check text-amber"></i>
      `;
      cat.appendChild(item);
    });
    dropdown.appendChild(cat);
  }

  // Render members
  if (matchMembers.length > 0) {
    const cat = document.createElement('div');
    cat.className = 'search-category';
    cat.innerHTML = '<div class="search-cat-title">Members</div>';

    matchMembers.forEach(u => {
      totalMatches++;
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.setAttribute('onclick', `switchAppView('members'); clearGlobalSearch()`);
      item.innerHTML = `
        <div class="search-result-main">
          <span class="search-result-title">${u.name}</span>
          <span class="search-result-sub">${u.role} • ${u.email}</span>
        </div>
        <span class="avatar avatar-xs" style="background-color:${u.color}">${u.avatar}</span>
      `;
      cat.appendChild(item);
    });
    dropdown.appendChild(cat);
  }

  if (totalMatches === 0) {
    dropdown.innerHTML = `
      <div class="search-empty">
        No matches found for "${query}"
      </div>
    `;
  }
}

function clearGlobalSearch() {
  document.getElementById('global-search-input').value = '';
  document.getElementById('search-results-dropdown').classList.add('hidden');
  document.getElementById('search-clear-btn').classList.add('hidden');
}

// Close search dropdown on click outside
window.addEventListener('click', (e) => {
  const container = document.querySelector('.global-search-container');
  if (container && !container.contains(e.target)) {
    document.getElementById('search-results-dropdown').classList.add('hidden');
  }
});

// ==========================================================================
// 15. SETTINGS FORM ACTIONS & PASSWORD HANDLERS
// ==========================================================================

function renderSettingsView() {
  if (!state.currentUser) return;
  const user = state.currentUser;

  // Pre-populate input fields
  document.getElementById('settings-fullname').value = user.name;
  document.getElementById('settings-email').value = user.email;
  document.getElementById('settings-role').value = user.role;

  // Avatar initials visual preview
  const avatarPreview = document.getElementById('settings-profile-avatar-preview');
  avatarPreview.textContent = user.avatar;
  avatarPreview.style.backgroundColor = user.color;

  // Select appropriate color choice picker
  const colorOptions = document.querySelectorAll('.color-opt');
  colorOptions.forEach(opt => {
    if (opt.getAttribute('data-color') === user.color) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });

  // Appearance Theme configurations
  document.getElementById('radio-theme-dark').checked = state.theme === 'dark';
  document.getElementById('radio-theme-light').checked = state.theme === 'light';
  
  document.getElementById('theme-card-dark').classList.toggle('active', state.theme === 'dark');
  document.getElementById('theme-card-light').classList.toggle('active', state.theme === 'light');
}

function selectAvatarColor(color, element) {
  if (!state.currentUser) return;
  state.currentUser.color = color;
  
  // Update state database array
  const uIdx = state.users.findIndex(u => u.id === state.currentUser.id);
  if (uIdx > -1) {
    state.users[uIdx].color = color;
  }

  // Update UI previews
  const preview = document.getElementById('settings-profile-avatar-preview');
  preview.style.backgroundColor = color;

  const colorOptions = document.querySelectorAll('.color-opt');
  colorOptions.forEach(opt => opt.classList.remove('selected'));
  element.classList.add('selected');

  saveStateToStorage();
  updateNavbarUserInfo();
}

function saveProfileSettings(event) {
  event.preventDefault();
  if (!state.currentUser) return;

  const name = document.getElementById('settings-fullname').value.trim();
  const email = document.getElementById('settings-email').value.trim();
  const role = document.getElementById('settings-role').value;

  const uIdx = state.users.findIndex(u => u.id === state.currentUser.id);
  if (uIdx > -1) {
    // Validate email duplicate check
    const duplicate = state.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.id !== state.currentUser.id);
    if (duplicate) {
      showToast('A user with that email already exists.', 'danger');
      return;
    }

    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

    state.currentUser.name = name;
    state.currentUser.email = email;
    state.currentUser.role = role;
    state.currentUser.avatar = initials;

    state.users[uIdx].name = name;
    state.users[uIdx].email = email;
    state.users[uIdx].role = role;
    state.users[uIdx].avatar = initials;

    saveStateToStorage();
    updateNavbarUserInfo();
    renderSettingsView();
    showToast('Profile updated successfully!');
  }
}

// Settings theme switcher trigger
function setApplicationTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  
  document.getElementById('radio-theme-dark').checked = theme === 'dark';
  document.getElementById('radio-theme-light').checked = theme === 'light';
  
  document.getElementById('theme-card-dark').classList.toggle('active', theme === 'dark');
  document.getElementById('theme-card-light').classList.toggle('active', theme === 'light');

  saveStateToStorage();
  showToast(`Switched to ${theme === 'dark' ? 'Dark' : 'Light'} Mode preference.`);
}

function saveNotificationPreferences(event) {
  event.preventDefault();
  showToast('Notification alert preferences saved!');
}

function savePasswordSettings(event) {
  event.preventDefault();
  if (!state.currentUser) return;

  const currentPass = document.getElementById('settings-old-pass').value;
  const newPass = document.getElementById('settings-new-pass').value;

  if (state.currentUser.password !== currentPass) {
    showToast('Current password incorrect. Please try again.', 'danger');
    return;
  }

  if (newPass.length < 6) {
    showToast('New password must be at least 6 characters.', 'warning');
    return;
  }

  const uIdx = state.users.findIndex(u => u.id === state.currentUser.id);
  if (uIdx > -1) {
    state.currentUser.password = newPass;
    state.users[uIdx].password = newPass;
    
    saveStateToStorage();
    document.getElementById('settings-password-form').reset();
    showToast('Password updated successfully!');
  }
}

function triggerResetDemoData() {
  if (confirm('Are you sure you want to restore default application settings and projects data? This will clear all modifications.')) {
    localStorage.removeItem(KEYS.USERS);
    localStorage.removeItem(KEYS.PROJECTS);
    localStorage.removeItem(KEYS.TASKS);
    localStorage.removeItem(KEYS.NOTIFICATIONS);
    localStorage.removeItem(KEYS.CURRENT_USER);
    
    showToast('Resetting workspace dataset... Reloading page.', 'info');
    setTimeout(() => {
      location.reload();
    }, 1500);
  }
}

function triggerDeleteAccount() {
  if (confirm('WARNING: Are you sure you want to permanently delete your account? This action is irreversible and you will be logged out.')) {
    state.users = state.users.filter(u => u.id !== state.currentUser.id);
    
    // Clear all tasks assigned to user (assigned to "Unassigned")
    state.tasks.forEach(t => {
      if (t.assigneeId === state.currentUser.id) {
        t.assigneeId = '';
      }
    });

    state.currentUser = null;
    saveStateToStorage();
    localStorage.removeItem(KEYS.CURRENT_USER);

    showToast('Account deleted successfully.', 'warning');
    setTimeout(() => {
      showLandingPage();
    }, 1000);
  }
}

function switchSettingsTab(tabName, buttonElement) {
  // Hide all panels
  const panels = document.querySelectorAll('.settings-panel');
  panels.forEach(p => p.classList.add('hidden'));

  // Remove active tags
  const tabs = document.querySelectorAll('.settings-tab-btn');
  tabs.forEach(t => t.classList.remove('active'));

  // Open corresponding tab panel
  document.getElementById(`setting-${tabName}-panel`).classList.remove('hidden');
  buttonElement.classList.add('active');
}

// ==========================================================================
// 16. MODALS OVERLAYS TRIGGERS SYSTEM
// ==========================================================================

function openModal(modalId) {
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById(modalId);
  
  if (overlay && modal) {
    overlay.classList.remove('hidden');
    modal.classList.remove('hidden');
  }
}

function closeActiveModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
    // Hide all modal cards
    const cards = overlay.querySelectorAll('.modal-card');
    cards.forEach(card => card.classList.add('hidden'));
  }
  activeDetailTaskId = null;
}

function handleOverlayClick(event) {
  // Close modal only if user clicks on the overlay backdrop itself
  if (event.target === document.getElementById('modal-overlay')) {
    closeActiveModal();
  }
}

// ESC Key listener to close modal
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeActiveModal();
  }
});

// ==========================================================================
// 17. MAIN APPLICATION LIFECYCLE & STARTUP
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial State Data loading
  initStorage();

  // 2. Set theme data-attribute
  document.documentElement.setAttribute('data-theme', state.theme);

  // 3. Setup Layout Actions
  setupMobileMenuToggles();

  // 4. Router check for active logged in user
  if (state.currentUser) {
    switchAppView('dashboard');
  } else {
    showLandingPage();
  }
});
