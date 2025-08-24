// Portal JavaScript - Ready for Firebase Integration

// Global variables
let currentUser = null;
let firebaseConfig = null; // Will be set when Firebase is integrated

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const logoutBtn = document.getElementById('logout-btn');
const instructorName = document.getElementById('instructor-name');
const loadingOverlay = document.getElementById('loading-overlay');

// Initialize portal when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializePortal();
    setupEventListeners();
    loadDashboardData();
});

// Initialize portal
function initializePortal() {
    // Check if user is authenticated (will be replaced with Firebase auth)
    const userData = localStorage.getItem('instructorData');
    if (userData) {
        currentUser = JSON.parse(userData);
        displayUserInfo();
    } else {
        // Redirect to login if not authenticated
        window.location.href = 'index.html';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    navItems.forEach(item => {
        item.addEventListener('click', handleNavClick);
    });

    // Logout
    logoutBtn.addEventListener('click', handleLogout);

    // Form submissions
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // Add class button
    const addClassBtn = document.getElementById('add-class-btn');
    if (addClassBtn) {
        addClassBtn.addEventListener('click', () => openModal('add-class'));
    }

    // Add lesson button
    const addLessonBtn = document.getElementById('add-lesson-btn');
    if (addLessonBtn) {
        addLessonBtn.addEventListener('click', () => openModal('add-lesson'));
    }

    // Upload resource button
    const uploadResourceBtn = document.getElementById('upload-resource-btn');
    if (uploadResourceBtn) {
        uploadResourceBtn.addEventListener('click', () => openModal('upload-resource'));
    }

    // Student search
    const studentSearch = document.getElementById('student-search');
    if (studentSearch) {
        studentSearch.addEventListener('input', handleStudentSearch);
    }
}

// Handle navigation clicks
function handleNavClick(e) {
    e.preventDefault();
    const targetSection = e.currentTarget.dataset.section;
    
    // Update active nav item
    navItems.forEach(item => item.classList.remove('active'));
    e.currentTarget.classList.add('active');
    
    // Show target section
    contentSections.forEach(section => section.classList.remove('active'));
    document.getElementById(targetSection).classList.add('active');
    
    // Load section data
    loadSectionData(targetSection);
}

// Handle logout
function handleLogout() {
    // Clear local storage
    localStorage.removeItem('instructorData');
    
    // Future: Firebase signOut()
    // firebase.auth().signOut();
    
    // Redirect to main site
    window.location.href = 'index.html';
}

// Display user information
function displayUserInfo() {
    if (currentUser && currentUser.name) {
        instructorName.textContent = currentUser.name;
    }
}

// Load dashboard data
function loadDashboardData() {
    showLoading();
    
    // Simulate API calls - replace with Firebase calls
    setTimeout(() => {
        // Update stats
        document.getElementById('total-students').textContent = '24';
        document.getElementById('active-classes').textContent = '6';
        document.getElementById('upcoming-lessons').textContent = '8';
        document.getElementById('rating').textContent = '4.9';
        
        // Load recent activity
        loadRecentActivity();
        
        // Load today's schedule
        loadTodaysSchedule();
        
        hideLoading();
    }, 1000);
}

// Load section-specific data
function loadSectionData(section) {
    switch(section) {
        case 'classes':
            loadClasses();
            break;
        case 'students':
            loadStudents();
            break;
        case 'schedule':
            loadSchedule();
            break;
        case 'resources':
            loadResources();
            break;
        case 'profile':
            loadProfile();
            break;
    }
}

// Load classes
function loadClasses() {
    const classesGrid = document.getElementById('classes-grid');
    const sampleClasses = [
        {
            name: 'Beginner Piano',
            students: 8,
            schedule: 'Mon, Wed 3:00 PM',
            level: 'Beginner'
        },
        {
            name: 'Jazz Guitar',
            students: 6,
            schedule: 'Tue, Thu 5:00 PM',
            level: 'Intermediate'
        },
        {
            name: 'Blues Harmonica',
            students: 4,
            schedule: 'Sat 10:00 AM',
            level: 'Advanced'
        }
    ];
    
    classesGrid.innerHTML = sampleClasses.map(cls => `
        <div class="class-card">
            <h3>${cls.name}</h3>
            <p><strong>Students:</strong> ${cls.students}</p>
            <p><strong>Schedule:</strong> ${cls.schedule}</p>
            <p><strong>Level:</strong> ${cls.level}</p>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                <button class="action-btn" onclick="editClass('${cls.name}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn" onclick="viewClassDetails('${cls.name}')">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Load students
function loadStudents() {
    const studentsTable = document.getElementById('students-tbody');
    const sampleStudents = [
        {
            name: 'Marcus Johnson',
            instrument: 'Piano',
            level: 'Intermediate',
            lastLesson: '2025-08-10',
            progress: 75
        },
        {
            name: 'Aaliyah Williams',
            instrument: 'Vocals',
            level: 'Beginner',
            lastLesson: '2025-08-09',
            progress: 45
        },
        {
            name: 'Jamal Davis',
            instrument: 'Guitar',
            level: 'Advanced',
            lastLesson: '2025-08-11',
            progress: 90
        }
    ];
    
    studentsTable.innerHTML = sampleStudents.map(student => `
        <tr>
            <td>${student.name}</td>
            <td>${student.instrument}</td>
            <td>${student.level}</td>
            <td>${student.lastLesson}</td>
            <td>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${student.progress}%"></div>
                </div>
                <small>${student.progress}%</small>
            </td>
            <td>
                <button class="action-btn" onclick="viewStudent('${student.name}')">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn" onclick="messageStudent('${student.name}')">
                    <i class="fas fa-message"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Load recent activity
function loadRecentActivity() {
    const activityList = document.getElementById('activity-list');
    const activities = [
        {
            time: '2:30 PM',
            content: '<strong>Marcus Johnson</strong> completed Piano Lesson #8'
        },
        {
            time: '1:15 PM',
            content: '<strong>New student</strong> Aaliyah Williams enrolled in Vocals'
        },
        {
            time: '11:00 AM',
            content: '<strong>Resource uploaded:</strong> "Blues Scale Exercises"'
        }
    ];
    
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <span class="activity-time">${activity.time}</span>
            <div class="activity-content">${activity.content}</div>
        </div>
    `).join('');
}

// Load today's schedule
function loadTodaysSchedule() {
    const scheduleList = document.getElementById('todays-schedule');
    const schedule = [
        {
            time: '3:00 PM',
            content: '<strong>Beginner Piano</strong> - Group Class (8 students)'
        },
        {
            time: '4:30 PM',
            content: '<strong>Marcus Johnson</strong> - Individual Piano Lesson'
        },
        {
            time: '5:30 PM',
            content: '<strong>Jazz Guitar</strong> - Group Class (6 students)'
        }
    ];
    
    scheduleList.innerHTML = schedule.map(item => `
        <div class="schedule-item">
            <span class="schedule-time">${item.time}</span>
            <div class="schedule-content">${item.content}</div>
        </div>
    `).join('');
}

// Handle profile update
function handleProfileUpdate(e) {
    e.preventDefault();
    showLoading();
    
    const formData = new FormData(e.target);
    const profileData = Object.fromEntries(formData);
    
    // Future: Update Firebase user profile
    // updateFirebaseProfile(profileData);
    
    setTimeout(() => {
        hideLoading();
        showNotification('Profile updated successfully!', 'success');
    }, 1000);
}

// Handle student search
function handleStudentSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#students-tbody tr');
    
    rows.forEach(row => {
        const studentName = row.cells[0].textContent.toLowerCase();
        const instrument = row.cells[1].textContent.toLowerCase();
        
        if (studentName.includes(searchTerm) || instrument.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Utility functions
function showLoading() {
    loadingOverlay.style.display = 'flex';
}

function hideLoading() {
    loadingOverlay.style.display = 'none';
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#c41e3a'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10001;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function openModal(type) {
    // Placeholder for modal functionality
    showNotification(`${type} modal would open here`, 'info');
}

// Placeholder functions for actions
function editClass(className) {
    showNotification(`Edit ${className} class`, 'info');
}

function viewClassDetails(className) {
    showNotification(`View ${className} details`, 'info');
}

function viewStudent(studentName) {
    showNotification(`View ${studentName} profile`, 'info');
}

function messageStudent(studentName) {
    showNotification(`Message ${studentName}`, 'info');
}

// Load other sections (placeholders)
function loadSchedule() {
    showNotification('Calendar loading...', 'info');
}

function loadResources() {
    showNotification('Resources loading...', 'info');
}

function loadProfile() {
    // Pre-fill form with current user data
    if (currentUser) {
        document.getElementById('first-name').value = currentUser.firstName || '';
        document.getElementById('last-name').value = currentUser.lastName || '';
        document.getElementById('email').value = currentUser.email || '';
    }
}

// Firebase Integration Functions (to be implemented)
/*
function initFirebase() {
    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
    
    // Auth state observer
    firebase.auth().onAuthStateChanged((user) => {
        if (user) {
            currentUser = user;
            loadUserProfile(user.uid);
        } else {
            window.location.href = 'index.html';
        }
    });
}

function loadUserProfile(uid) {
    firebase.firestore().collection('instructors').doc(uid).get()
        .then((doc) => {
            if (doc.exists) {
                currentUser = { ...currentUser, ...doc.data() };
                displayUserInfo();
            }
        });
}

function updateFirebaseProfile(profileData) {
    const uid = firebase.auth().currentUser.uid;
    return firebase.firestore().collection('instructors').doc(uid).update(profileData);
}
*/
