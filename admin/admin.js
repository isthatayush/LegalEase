// LegalEase Admin Panel JavaScript

class AdminPanel {
  constructor() {
    this.apiBaseUrl = 'http://localhost:5000/api';
    this.token = localStorage.getItem('admin_token');
    this.currentUser = null;
    this.charts = {};
    
    this.init();
  }

  async init() {
    // Check if user is logged in
    if (this.token) {
      try {
        await this.verifyToken();
        this.showDashboard();
        await this.loadDashboardData();
      } catch (error) {
        this.showLogin();
      }
    } else {
      this.showLogin();
    }

    this.setupEventListeners();
  }

  setupEventListeners() {
    // Login form
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLogin();
    });

    // Logout button
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
      this.handleLogout();
    });

    // Sidebar toggle
    document.getElementById('sidebarToggle')?.addEventListener('click', () => {
      this.toggleSidebar();
    });

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.dataset.section;
        this.showSection(section);
      });
    });

    // Search inputs
    document.getElementById('userSearch')?.addEventListener('input', (e) => {
      this.debounce(() => this.loadUsers(), 300)();
    });

    document.getElementById('querySearch')?.addEventListener('input', (e) => {
      this.debounce(() => this.loadQueries(), 300)();
    });

    // Filter selects
    document.getElementById('userRoleFilter')?.addEventListener('change', () => {
      this.loadUsers();
    });

    document.getElementById('userStatusFilter')?.addEventListener('change', () => {
      this.loadUsers();
    });

    document.getElementById('queryCategoryFilter')?.addEventListener('change', () => {
      this.loadQueries();
    });

    document.getElementById('queryUrgencyFilter')?.addEventListener('change', () => {
      this.loadQueries();
    });

    // Analytics controls
    document.getElementById('queryTimeRange')?.addEventListener('change', () => {
      this.updateQueryTrendChart();
    });

    document.getElementById('updateAnalytics')?.addEventListener('click', () => {
      this.loadAnalytics();
    });

    // Settings
    document.getElementById('saveSettings')?.addEventListener('click', () => {
      this.saveSettings();
    });

    document.getElementById('resetSettings')?.addEventListener('click', () => {
      this.resetSettings();
    });
  }

  async handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loginBtn = document.querySelector('.login-btn');
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoading = loginBtn.querySelector('.btn-loading');

    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';
    loginBtn.disabled = true;

    try {
      const response = await fetch(`${this.apiBaseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        this.token = data.data.token;
        this.currentUser = data.data.user;
        localStorage.setItem('admin_token', this.token);
        this.showDashboard();
        await this.loadDashboardData();
      } else {
        this.showError(data.message);
      }
    } catch (error) {
      this.showError('Login failed. Please try again.');
    } finally {
      // Reset button state
      btnText.style.display = 'block';
      btnLoading.style.display = 'none';
      loginBtn.disabled = false;
    }
  }

  async handleLogout() {
    try {
      await fetch(`${this.apiBaseUrl}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.token = null;
      this.currentUser = null;
      localStorage.removeItem('admin_token');
      this.showLogin();
    }
  }

  async verifyToken() {
    const response = await fetch(`${this.apiBaseUrl}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${this.token}`
      }
    });

    if (!response.ok) {
      throw new Error('Invalid token');
    }

    const data = await response.json();
    this.currentUser = data.data.user;
  }

  showLogin() {
    document.getElementById('loginPage').style.display = 'block';
    document.getElementById('adminDashboard').style.display = 'none';
  }

  showDashboard() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';
    
    // Update user info
    if (this.currentUser) {
      document.getElementById('userName').textContent = this.currentUser.name;
      document.getElementById('userRole').textContent = this.currentUser.role;
      document.getElementById('userInitials').textContent = this.currentUser.name.charAt(0).toUpperCase();
    }
  }

  showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
      section.classList.remove('active');
    });

    // Show selected section
    document.getElementById(`${sectionName}Section`).classList.add('active');

    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

    // Update page title
    const titles = {
      dashboard: 'Dashboard',
      users: 'User Management',
      queries: 'Query Management',
      analytics: 'Analytics',
      settings: 'Settings'
    };
    document.getElementById('pageTitle').textContent = titles[sectionName];

    // Load section data
    switch (sectionName) {
      case 'dashboard':
        this.loadDashboardData();
        break;
      case 'users':
        this.loadUsers();
        break;
      case 'queries':
        this.loadQueries();
        break;
      case 'analytics':
        this.loadAnalytics();
        break;
    }
  }

  async loadDashboardData() {
    this.showLoading();
    
    try {
      const response = await fetch(`${this.apiBaseUrl}/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        this.updateDashboardStats(data.data.overview);
        this.updateRecentQueries(data.data.recentQueries);
        this.createQueryTrendChart(data.data.growth.queries);
        this.createCategoryChart(data.data.analytics.categoryDistribution);
      }
    } catch (error) {
      console.error('Dashboard load error:', error);
    } finally {
      this.hideLoading();
    }
  }

  updateDashboardStats(stats) {
    document.getElementById('totalUsers').textContent = stats.totalUsers.toLocaleString();
    document.getElementById('totalQueries').textContent = stats.totalQueries.toLocaleString();
    document.getElementById('activeUsers').textContent = stats.activeUsers.toLocaleString();
    
    // Calculate growth percentages (mock data for now)
    document.getElementById('userGrowth').textContent = `+${stats.newUsersThisMonth} this month`;
    document.getElementById('queryGrowth').textContent = `+${stats.queriesThisMonth} this month`;
    document.getElementById('activeGrowth').textContent = `${Math.round((stats.activeUsers / stats.totalUsers) * 100)}% active`;
  }

  updateRecentQueries(queries) {
    const container = document.getElementById('recentQueries');
    container.innerHTML = '';

    queries.forEach(query => {
      const item = document.createElement('div');
      item.className = 'activity-item';
      item.innerHTML = `
        <div class="activity-avatar">
          ${query.userId?.name?.charAt(0) || 'U'}
        </div>
        <div class="activity-content">
          <div class="activity-text">${query.query.substring(0, 50)}...</div>
          <div class="activity-time">${this.formatDate(query.createdAt)}</div>
        </div>
      `;
      container.appendChild(item);
    });
  }

  createQueryTrendChart(data) {
    const ctx = document.getElementById('queryTrendChart');
    if (!ctx) return;

    if (this.charts.queryTrend) {
      this.charts.queryTrend.destroy();
    }

    const labels = data.map(item => `${item._id.day}/${item._id.month}`);
    const values = data.map(item => item.count);

    this.charts.queryTrend = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Queries',
          data: values,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }

  createCategoryChart(data) {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;

    if (this.charts.category) {
      this.charts.category.destroy();
    }

    const labels = Object.keys(data);
    const values = Object.values(data);
    const colors = [
      '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
      '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'
    ];

    this.charts.category = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: colors.slice(0, labels.length),
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }

  async loadUsers(page = 1) {
    const search = document.getElementById('userSearch')?.value || '';
    const role = document.getElementById('userRoleFilter')?.value || '';
    const isActive = document.getElementById('userStatusFilter')?.value || '';

    try {
      const params = new URLSearchParams({
        page,
        ...(search && { search }),
        ...(role && { role }),
        ...(isActive && { isActive })
      });

      const response = await fetch(`${this.apiBaseUrl}/admin/users?${params}`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        this.renderUsersTable(data.data.users);
        this.renderPagination('usersPagination', data.data.pagination, (page) => this.loadUsers(page));
      }
    } catch (error) {
      console.error('Users load error:', error);
    }
  }

  renderUsersTable(users) {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';

    users.forEach(user => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <div class="user-avatar" style="width: 32px; height: 32px; background: linear-gradient(135deg, #3b82f6, #1d4ed8); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.75rem; font-weight: 600;">
              ${user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style="font-weight: 600; color: var(--text-primary);">${user.name}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${user.email}</div>
            </div>
          </div>
        </td>
        <td>${user.email}</td>
        <td><span class="role-badge ${user.role}">${user.role}</span></td>
        <td><span class="status-badge ${user.isActive ? 'active' : 'inactive'}">${user.isActive ? 'Active' : 'Inactive'}</span></td>
        <td>${user.usage?.totalQueries || 0}</td>
        <td>${user.lastLogin ? this.formatDate(user.lastLogin) : 'Never'}</td>
        <td>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-secondary" onclick="adminPanel.editUser('${user._id}')">Edit</button>
            ${user.role !== 'super_admin' ? `<button class="btn btn-danger" onclick="adminPanel.deleteUser('${user._id}')">Delete</button>` : ''}
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  async loadQueries(page = 1) {
    const search = document.getElementById('querySearch')?.value || '';
    const category = document.getElementById('queryCategoryFilter')?.value || '';
    const urgency = document.getElementById('queryUrgencyFilter')?.value || '';

    try {
      const params = new URLSearchParams({
        page,
        ...(search && { search }),
        ...(category && { category }),
        ...(urgency && { urgency })
      });

      const response = await fetch(`${this.apiBaseUrl}/admin/queries?${params}`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        this.renderQueriesTable(data.data.queries);
        this.renderPagination('queriesPagination', data.data.pagination, (page) => this.loadQueries(page));
      }
    } catch (error) {
      console.error('Queries load error:', error);
    }
  }

  renderQueriesTable(queries) {
    const tbody = document.getElementById('queriesTableBody');
    tbody.innerHTML = '';

    queries.forEach(query => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <div class="user-avatar" style="width: 32px; height: 32px; background: linear-gradient(135deg, #3b82f6, #1d4ed8); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.75rem; font-weight: 600;">
              ${query.userId?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <div style="font-weight: 600; color: var(--text-primary);">${query.userId?.name || 'Unknown User'}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${query.userId?.email || ''}</div>
            </div>
          </div>
        </td>
        <td>
          <div style="max-width: 200px;">
            <div style="font-weight: 500; color: var(--text-primary); margin-bottom: 0.25rem;">${query.query.substring(0, 50)}...</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${query.category} • ${query.urgency}</div>
          </div>
        </td>
        <td><span class="status-badge ${query.category}">${query.category}</span></td>
        <td><span class="status-badge ${query.urgency}">${query.urgency}</span></td>
        <td>${query.response?.aiProvider || 'Unknown'}</td>
        <td>
          ${query.feedback?.rating ? 
            `<div style="display: flex; align-items: center; gap: 0.25rem;">
              <span style="color: #f59e0b;">★</span>
              <span>${query.feedback.rating}/5</span>
            </div>` : 
            '<span style="color: var(--text-muted);">No rating</span>'
          }
        </td>
        <td>${this.formatDate(query.createdAt)}</td>
        <td>
          <button class="btn btn-secondary" onclick="adminPanel.viewQuery('${query._id}')">View</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  async loadAnalytics() {
    const startDate = document.getElementById('analyticsStartDate')?.value;
    const endDate = document.getElementById('analyticsEndDate')?.value;

    try {
      const params = new URLSearchParams();
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);

      const response = await fetch(`${this.apiBaseUrl}/admin/analytics?${params}`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        this.updateAnalyticsMetrics(data.data);
        this.createAIProviderChart(data.data.aiProviderDistribution);
        this.createHourlyChart(data.data.hourlyDistribution);
      }
    } catch (error) {
      console.error('Analytics load error:', error);
    }
  }

  updateAnalyticsMetrics(data) {
    document.getElementById('avgResponseTime').textContent = `${data.avgProcessingTime || 0}ms`;
    document.getElementById('successRate').textContent = `${Math.round((data.avgRating || 0) * 20)}%`;
    document.getElementById('userSatisfaction').textContent = `${Math.round((data.avgRating || 0) * 20)}%`;
  }

  createAIProviderChart(data) {
    const ctx = document.getElementById('aiProviderChart');
    if (!ctx) return;

    if (this.charts.aiProvider) {
      this.charts.aiProvider.destroy();
    }

    const labels = Object.keys(data);
    const values = Object.values(data);

    this.charts.aiProvider = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Usage',
          data: values,
          backgroundColor: [
            '#3b82f6', '#10b981', '#f59e0b', '#ef4444'
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }

  createHourlyChart(data) {
    const ctx = document.getElementById('hourlyChart');
    if (!ctx) return;

    if (this.charts.hourly) {
      this.charts.hourly.destroy();
    }

    const labels = data.map(item => `${item._id}:00`);
    const values = data.map(item => item.count);

    this.charts.hourly = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Queries per Hour',
          data: values,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }

  renderPagination(containerId, pagination, onPageChange) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.textContent = 'Previous';
    prevBtn.disabled = !pagination.hasPrev;
    prevBtn.onclick = () => onPageChange(pagination.current - 1);
    container.appendChild(prevBtn);

    // Page numbers
    for (let i = 1; i <= pagination.pages; i++) {
      const pageBtn = document.createElement('button');
      pageBtn.textContent = i;
      pageBtn.className = i === pagination.current ? 'active' : '';
      pageBtn.onclick = () => onPageChange(i);
      container.appendChild(pageBtn);
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.disabled = !pagination.hasNext;
    nextBtn.onclick = () => onPageChange(pagination.current + 1);
    container.appendChild(nextBtn);
  }

  toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('open');
  }

  showLoading() {
    document.getElementById('loadingOverlay').style.display = 'flex';
  }

  hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
  }

  showError(message) {
    const errorDiv = document.getElementById('loginError');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    setTimeout(() => {
      errorDiv.style.display = 'none';
    }, 5000);
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // User management methods
  async editUser(userId) {
    // Implementation for editing user
    console.log('Edit user:', userId);
  }

  async deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        const response = await fetch(`${this.apiBaseUrl}/admin/users/${userId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${this.token}`
          }
        });

        if (response.ok) {
          this.loadUsers();
        }
      } catch (error) {
        console.error('Delete user error:', error);
      }
    }
  }

  async viewQuery(queryId) {
    // Implementation for viewing query details
    console.log('View query:', queryId);
  }

  async saveSettings() {
    // Implementation for saving settings
    console.log('Save settings');
  }

  async resetSettings() {
    // Implementation for resetting settings
    console.log('Reset settings');
  }
}

// Initialize admin panel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.adminPanel = new AdminPanel();
});
