// Authentication API Web Interface
class AuthAPI {
    constructor() {
        this.baseUrl = window.location.origin;
        this.apiUrl = `${this.baseUrl}/api/auth`;
        this.currentUser = null;
        this.accessToken = localStorage.getItem('accessToken');
        this.refreshToken = localStorage.getItem('refreshToken');
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing Authentication API Interface');
        await this.checkApiStatus();
        this.loadCurrentUser();
        this.setupEventListeners();
    }

    // API Status Check
    async checkApiStatus() {
        const statusElement = document.getElementById('apiStatus');
        try {
            const response = await fetch(`${this.apiUrl}/health`);
            if (response.ok) {
                const data = await response.json();
                statusElement.className = 'status-indicator online';
                statusElement.innerHTML = '<i class="fas fa-circle"></i><span>API Online</span>';
                this.showNotification('API is running successfully!', 'success');
            } else {
                throw new Error('API not responding');
            }
        } catch (error) {
            statusElement.className = 'status-indicator offline';
            statusElement.innerHTML = '<i class="fas fa-circle"></i><span>API Offline</span>';
            this.showNotification('API is not available', 'error');
        }
    }

    // Authentication Methods
    async login(username, password) {
        try {
            const response = await fetch(`${this.apiUrl}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            if (response.ok) {
                const data = await response.json();
                this.setTokens(data.accessToken, data.refreshToken);
                this.currentUser = data.user;
                this.updateUI();
                this.showNotification(`Welcome back, ${data.user.username}!`, 'success');
                return { success: true, data };
            } else {
                const error = await response.json();
                this.showNotification(error.message || 'Login failed', 'error');
                return { success: false, error };
            }
        } catch (error) {
            this.showNotification('Login failed: Network error', 'error');
            return { success: false, error };
        }
    }

    async register(userData) {
        try {
            const response = await fetch(`${this.apiUrl}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            if (response.ok) {
                const data = await response.json();
                this.setTokens(data.accessToken, data.refreshToken);
                this.currentUser = data.user;
                this.updateUI();
                this.showNotification(`Account created successfully! Welcome, ${data.user.username}!`, 'success');
                return { success: true, data };
            } else {
                const error = await response.json();
                this.showNotification(error.message || 'Registration failed', 'error');
                return { success: false, error };
            }
        } catch (error) {
            this.showNotification('Registration failed: Network error', 'error');
            return { success: false, error };
        }
    }

    async logout() {
        try {
            if (this.refreshToken) {
                await fetch(`${this.apiUrl}/revoke`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.accessToken}`
                    },
                    body: JSON.stringify({ refreshToken: this.refreshToken })
                });
            }
        } catch (error) {
            console.warn('Failed to revoke token on server:', error);
        }

        this.clearTokens();
        this.currentUser = null;
        this.updateUI();
        this.showNotification('Logged out successfully', 'info');
        showSection('welcomeSection');
    }

    async getProfile() {
        try {
            const response = await fetch(`${this.apiUrl}/profile`, {
                headers: {
                    'Authorization': `Bearer ${this.accessToken}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                this.currentUser = data;
                this.updateProfileDisplay(data);
                return { success: true, data };
            } else if (response.status === 401) {
                // Try to refresh token
                const refreshResult = await this.refreshAccessToken();
                if (refreshResult.success) {
                    return this.getProfile(); // Retry with new token
                } else {
                    this.logout();
                    return { success: false, error: 'Session expired' };
                }
            } else {
                const error = await response.json();
                return { success: false, error };
            }
        } catch (error) {
            return { success: false, error };
        }
    }

    async refreshAccessToken() {
        if (!this.refreshToken) {
            return { success: false, error: 'No refresh token' };
        }

        try {
            const response = await fetch(`${this.apiUrl}/refresh`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ refreshToken: this.refreshToken })
            });

            if (response.ok) {
                const data = await response.json();
                this.setTokens(data.accessToken, data.refreshToken);
                return { success: true, data };
            } else {
                this.clearTokens();
                return { success: false, error: 'Token refresh failed' };
            }
        } catch (error) {
            this.clearTokens();
            return { success: false, error };
        }
    }

    // Token Management
    setTokens(accessToken, refreshToken) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
    }

    clearTokens() {
        this.accessToken = null;
        this.refreshToken = null;
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('currentUser');
    }

    loadCurrentUser() {
        const userData = localStorage.getItem('currentUser');
        if (userData && this.accessToken) {
            try {
                this.currentUser = JSON.parse(userData);
                this.updateUI();
            } catch (error) {
                console.warn('Failed to parse stored user data');
                localStorage.removeItem('currentUser');
            }
        }
    }

    saveCurrentUser() {
        if (this.currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        }
    }

    // UI Management
    updateUI() {
        const userInfo = document.getElementById('userInfo');
        const userDisplay = document.getElementById('userDisplay');

        if (this.currentUser) {
            userInfo.style.display = 'block';
            userDisplay.textContent = `${this.currentUser.username} (${this.currentUser.roles.join(', ')})`;
            this.saveCurrentUser();
        } else {
            userInfo.style.display = 'none';
        }
    }

    updateProfileDisplay(userData) {
        const profileContent = document.getElementById('profileContent');
        if (!userData) {
            profileContent.innerHTML = '<p class="no-user">Please login to view your profile</p>';
            return;
        }

        const createdDate = new Date(userData.createdAt).toLocaleDateString();
        const lastLogin = userData.lastLoginAt ? new Date(userData.lastLoginAt).toLocaleString() : 'Never';

        profileContent.innerHTML = `
            <div class="profile-card">
                <div class="profile-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="profile-info">
                    <h4>${userData.firstName} ${userData.lastName}</h4>
                    <p><i class="fas fa-at"></i> ${userData.username}</p>
                    <p><i class="fas fa-envelope"></i> ${userData.email}</p>
                    <p><i class="fas fa-calendar"></i> Member since ${createdDate}</p>
                    <p><i class="fas fa-clock"></i> Last login: ${lastLogin}</p>
                </div>
                <div class="profile-badges">
                    ${userData.roles.map(role => `<span class="badge">${role}</span>`).join('')}
                </div>
                <div class="profile-actions">
                    <button class="btn btn-info" onclick="authAPI.getProfile()">
                        <i class="fas fa-sync"></i> Refresh Profile
                    </button>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Auto-refresh profile when switching to profile tab
        const profileTab = document.querySelector('[onclick="switchTab(\'profile\')"]');
        if (profileTab) {
            profileTab.addEventListener('click', () => {
                if (this.currentUser) {
                    this.getProfile();
                }
            });
        }
    }

    // Testing Methods
    async testHealthCheck() {
        const resultsElement = document.getElementById('testResults');
        resultsElement.textContent = 'Testing health check endpoint...\n';

        try {
            const startTime = Date.now();
            const response = await fetch(`${this.apiUrl}/health`);
            const endTime = Date.now();
            const data = await response.json();

            resultsElement.textContent += `✅ Health Check Success!\n`;
            resultsElement.textContent += `Response Time: ${endTime - startTime}ms\n`;
            resultsElement.textContent += `Status: ${response.status}\n`;
            resultsElement.textContent += `Response:\n${JSON.stringify(data, null, 2)}`;
        } catch (error) {
            resultsElement.textContent += `❌ Health Check Failed!\n`;
            resultsElement.textContent += `Error: ${error.message}`;
        }
    }

    async testPasswordService() {
        const resultsElement = document.getElementById('testResults');
        resultsElement.textContent = 'Testing password service endpoint...\n';

        const testPassword = 'TestPassword123!';

        try {
            const startTime = Date.now();
            const response = await fetch(`${this.apiUrl}/test-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ password: testPassword })
            });
            const endTime = Date.now();
            const data = await response.json();

            resultsElement.textContent += `✅ Password Service Success!\n`;
            resultsElement.textContent += `Response Time: ${endTime - startTime}ms\n`;
            resultsElement.textContent += `Status: ${response.status}\n`;
            resultsElement.textContent += `Test Password: "${testPassword}"\n`;
            resultsElement.textContent += `Hash Validation: ${data.isValid ? '✅ PASS' : '❌ FAIL'}\n`;
            resultsElement.textContent += `Response:\n${JSON.stringify(data, null, 2)}`;
        } catch (error) {
            resultsElement.textContent += `❌ Password Service Failed!\n`;
            resultsElement.textContent += `Error: ${error.message}`;
        }
    }

    // Notification System
    showNotification(message, type = 'info', duration = 5000) {
        const notifications = document.getElementById('notifications');
        const notification = document.createElement('div');
        
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            info: 'fas fa-info-circle',
            warning: 'fas fa-exclamation-triangle'
        };

        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="${icons[type] || icons.info}"></i>
            <span>${message}</span>
        `;

        notifications.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => {
                notifications.removeChild(notification);
            }, 300);
        }, duration);
    }
}

// Global Functions for UI Interaction
function showSection(sectionId) {
    const sections = ['welcomeSection', 'authSection', 'testSection'];
    sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.style.display = id === sectionId ? 'block' : 'none';
        }
    });
}

function switchTab(tabName) {
    const tabs = ['login', 'register', 'profile'];
    const tabButtons = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.auth-form');

    // Update tab buttons
    tabButtons.forEach((btn, index) => {
        if (tabs[index] === tabName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update forms
    forms.forEach(form => {
        const formId = form.id.replace('Form', '');
        form.style.display = formId === tabName ? 'block' : 'none';
    });

    // Load profile data if switching to profile tab
    if (tabName === 'profile' && authAPI.currentUser) {
        authAPI.getProfile();
    } else if (tabName === 'profile' && !authAPI.currentUser) {
        authAPI.updateProfileDisplay(null);
    }
}

function openSwagger() {
    window.open('/swagger', '_blank');
}

// Form Handlers
async function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Show loading state
    submitButton.classList.add('loading');
    submitButton.disabled = true;

    try {
        const formData = new FormData(form);
        const username = formData.get('username');
        const password = formData.get('password');

        const result = await authAPI.login(username, password);
        
        if (result.success) {
            form.reset();
            switchTab('profile');
        }
    } finally {
        // Remove loading state
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
    }
}

async function handleRegister(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Show loading state
    submitButton.classList.add('loading');
    submitButton.disabled = true;

    try {
        const formData = new FormData(form);
        const userData = {
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password'),
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName')
        };

        // Basic validation
        if (userData.password.length < 6) {
            authAPI.showNotification('Password must be at least 6 characters long', 'error');
            return;
        }

        const result = await authAPI.register(userData);
        
        if (result.success) {
            form.reset();
            switchTab('profile');
        }
    } finally {
        // Remove loading state
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
    }
}

function logout() {
    authAPI.logout();
}

function testHealthCheck() {
    showSection('testSection');
    authAPI.testHealthCheck();
}

function testPasswordService() {
    showSection('testSection');
    authAPI.testPasswordService();
}

// Initialize the application
let authAPI;
document.addEventListener('DOMContentLoaded', () => {
    authAPI = new AuthAPI();
    
    // Show welcome section by default
    showSection('welcomeSection');
    
    console.log('✅ Authentication API Interface loaded successfully!');
});