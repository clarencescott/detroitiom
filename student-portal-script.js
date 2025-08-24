// Student Portal JavaScript - Ready for Firebase Integration

// Global variables
let currentStudent = null;
let firebaseConfig = null; // Will be set when Firebase is integrated

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const logoutBtn = document.getElementById('logout-btn');
const studentName = document.getElementById('student-name');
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
    const userData = localStorage.getItem('studentData');
    if (userData) {
        currentStudent = JSON.parse(userData);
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

    // Quick action buttons
    setupQuickActions();

    // Metronome controls
    setupMetronome();

    // Tab switching
    setupTabs();

    // Filter buttons
    setupFilters();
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
    localStorage.removeItem('studentData');
    
    // Future: Firebase signOut()
    // firebase.auth().signOut();
    
    // Redirect to main site
    window.location.href = 'index.html';
}

// Display user information
function displayUserInfo() {
    if (currentStudent && currentStudent.name) {
        studentName.textContent = currentStudent.name;
    }
}

// Load dashboard data
function loadDashboardData() {
    showLoading();
    
    // Simulate API calls - replace with Firebase calls
    setTimeout(() => {
        // Update stats
        document.getElementById('total-lessons').textContent = '18';
        document.getElementById('practice-hours').textContent = '42';
        document.getElementById('achievements').textContent = '7';
        document.getElementById('progress-level').textContent = 'Intermediate';
        
        // Load upcoming lessons
        loadUpcomingLessons();
        
        // Load recent practice
        loadRecentPractice();
        
        hideLoading();
    }, 1000);
}

// Load section-specific data
function loadSectionData(section) {
    switch(section) {
        case 'lessons':
            loadLessons();
            break;
        case 'progress':
            loadProgress();
            break;
        case 'practice':
            loadPracticeHistory();
            break;
        case 'assignments':
            loadAssignments();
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

// Load upcoming lessons
function loadUpcomingLessons() {
    const lessonsList = document.getElementById('upcoming-lessons-list');
    const lessons = [
        {
            time: 'Today 3:00 PM',
            content: '<strong>Piano Lesson</strong> with Ms. Johnson - Working on blues scales'
        },
        {
            time: 'Tomorrow 4:00 PM',
            content: '<strong>Music Theory</strong> with Mr. Davis - Chord progressions'
        },
        {
            time: 'Friday 2:30 PM',
            content: '<strong>Piano Lesson</strong> with Ms. Johnson - Practice session'
        }
    ];
    
    lessonsList.innerHTML = lessons.map(lesson => `
        <div class="lesson-item">
            <span class="lesson-time">${lesson.time}</span>
            <div class="lesson-content">${lesson.content}</div>
        </div>
    `).join('');
}

// Load recent practice
function loadRecentPractice() {
    const practiceList = document.getElementById('recent-practice-list');
    const sessions = [
        {
            time: 'Yesterday',
            content: '<strong>45 minutes</strong> - Scales and arpeggios practice'
        },
        {
            time: '2 days ago',
            content: '<strong>30 minutes</strong> - Jazz improvisation exercises'
        },
        {
            time: '3 days ago',
            content: '<strong>60 minutes</strong> - Song practice: "Autumn Leaves"'
        }
    ];
    
    practiceList.innerHTML = sessions.map(session => `
        <div class="practice-item">
            <span class="practice-time">${session.time}</span>
            <div class="practice-content">${session.content}</div>
        </div>
    `).join('');
}

// Load lessons
function loadLessons() {
    const lessonsGrid = document.getElementById('lessons-grid');
    const sampleLessons = [
        {
            title: 'Blues Piano Fundamentals',
            instructor: 'Ms. Johnson',
            date: '2025-08-20',
            status: 'completed',
            notes: 'Great progress on 12-bar blues'
        },
        {
            title: 'Jazz Improvisation',
            instructor: 'Mr. Davis',
            date: '2025-08-22',
            status: 'upcoming',
            notes: 'Focus on modal scales'
        },
        {
            title: 'Music Theory Review',
            instructor: 'Ms. Williams',
            date: '2025-08-18',
            status: 'completed',
            notes: 'Chord progressions mastered'
        }
    ];
    
    lessonsGrid.innerHTML = sampleLessons.map(lesson => `
        <div class="lesson-card">
            <h3>${lesson.title}</h3>
            <p><strong>Instructor:</strong> ${lesson.instructor}</p>
            <p><strong>Date:</strong> ${lesson.date}</p>
            <p><strong>Status:</strong> <span class="status-${lesson.status}">${lesson.status}</span></p>
            <p><strong>Notes:</strong> ${lesson.notes}</p>
        </div>
    `).join('');
}

// Load assignments
function loadAssignments() {
    const assignmentsList = document.getElementById('assignments-list');
    const assignments = [
        {
            title: 'Practice "Autumn Leaves"',
            dueDate: '2025-08-25',
            status: 'pending',
            description: 'Learn the melody and basic chord progression'
        },
        {
            title: 'Scale Practice',
            dueDate: '2025-08-23',
            status: 'completed',
            description: 'Practice C major and A minor scales'
        },
        {
            title: 'Jazz Listening Assignment',
            dueDate: '2025-08-28',
            status: 'pending',
            description: 'Listen to Miles Davis - Kind of Blue album'
        }
    ];
    
    assignmentsList.innerHTML = assignments.map(assignment => `
        <div class="assignment-card">
            <h3>${assignment.title}</h3>
            <p><strong>Due:</strong> ${assignment.dueDate}</p>
            <p><strong>Status:</strong> <span class="status-${assignment.status}">${assignment.status}</span></p>
            <p>${assignment.description}</p>
            <div class="assignment-actions">
                <button class="action-btn" onclick="markComplete('${assignment.title}')">
                    <i class="fas fa-check"></i> Mark Complete
                </button>
            </div>
        </div>
    `).join('');
}

// Load resources
function loadResources() {
    loadSheetMusic();
    loadExercises();
    loadRecordings();
    loadVideos();
}

function loadSheetMusic() {
    const grid = document.getElementById('sheet-music-grid');
    const sheetMusic = [
        { title: 'Blues Scale Exercise', artist: 'Traditional', difficulty: 'Beginner' },
        { title: 'Autumn Leaves', artist: 'Les Paul', difficulty: 'Intermediate' },
        { title: 'Take Five', artist: 'Dave Brubeck', difficulty: 'Advanced' }
    ];
    
    grid.innerHTML = sheetMusic.map(sheet => `
        <div class="resource-card">
            <h4>${sheet.title}</h4>
            <p>Artist: ${sheet.artist}</p>
            <p>Difficulty: ${sheet.difficulty}</p>
            <button class="download-btn">Download</button>
        </div>
    `).join('');
}

// Setup quick actions
function setupQuickActions() {
    // These functions will be called by the HTML buttons
    window.startPracticeSession = function() {
        showNotification('Practice session started!', 'success');
        // Future: Start practice timer, log to Firebase
    };
    
    window.viewAssignments = function() {
        // Switch to assignments section
        document.querySelector('[data-section="assignments"]').click();
    };
    
    window.contactInstructor = function() {
        showNotification('Instructor contact feature coming soon!', 'info');
    };
}

// Setup metronome
function setupMetronome() {
    const playBtn = document.getElementById('metronome-play');
    const tempoSlider = document.getElementById('tempo-slider');
    const tempoDisplay = document.getElementById('tempo-display');
    
    if (tempoSlider && tempoDisplay) {
        tempoSlider.addEventListener('input', function() {
            tempoDisplay.textContent = this.value + ' BPM';
        });
    }
    
    if (playBtn) {
        let isPlaying = false;
        playBtn.addEventListener('click', function() {
            isPlaying = !isPlaying;
            this.innerHTML = isPlaying ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
            showNotification(isPlaying ? 'Metronome started' : 'Metronome stopped', 'info');
        });
    }
}

// Setup tabs
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show target tab content
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Setup filters
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Apply filter (placeholder)
            showNotification(`Filtered by: ${filter}`, 'info');
        });
    });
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
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#dc143c'};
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

// Placeholder functions for actions
function markComplete(assignmentTitle) {
    showNotification(`Marked "${assignmentTitle}" as complete`, 'success');
}

// Load other sections (placeholders)
function loadProgress() {
    showNotification('Progress data loading...', 'info');
    // Load achievements
    const achievementsGrid = document.getElementById('achievements-grid');
    const achievements = [
        { icon: 'fas fa-trophy', title: 'First Lesson' },
        { icon: 'fas fa-music', title: 'Scale Master' },
        { icon: 'fas fa-star', title: 'Perfect Practice' },
        { icon: 'fas fa-medal', title: 'Blues Student' }
    ];
    
    achievementsGrid.innerHTML = achievements.map(achievement => `
        <div class="achievement-badge">
            <i class="${achievement.icon}"></i>
            <h4>${achievement.title}</h4>
        </div>
    `).join('');
}

function loadPracticeHistory() {
    showNotification('Practice history loading...', 'info');
}

function loadSchedule() {
    showNotification('Schedule loading...', 'info');
}

function loadExercises() {
    const grid = document.getElementById('exercises-grid');
    const exercises = [
        { title: 'Finger Independence', type: 'Technical', duration: '15 min' },
        { title: 'Chord Progressions', type: 'Theory', duration: '20 min' },
        { title: 'Improvisation Basics', type: 'Creative', duration: '25 min' }
    ];
    
    grid.innerHTML = exercises.map(exercise => `
        <div class="resource-card">
            <h4>${exercise.title}</h4>
            <p>Type: ${exercise.type}</p>
            <p>Duration: ${exercise.duration}</p>
            <button class="download-btn">Start Exercise</button>
        </div>
    `).join('');
}

function loadRecordings() {
    const grid = document.getElementById('recordings-grid');
    const recordings = [
        { title: 'Blues Scale Demo', artist: 'Ms. Johnson', duration: '3:45' },
        { title: 'Jazz Standards Collection', artist: 'Mr. Davis', duration: '15:20' },
        { title: 'Student Recital 2025', artist: 'Various', duration: '45:30' }
    ];
    
    grid.innerHTML = recordings.map(recording => `
        <div class="resource-card">
            <h4>${recording.title}</h4>
            <p>Artist: ${recording.artist}</p>
            <p>Duration: ${recording.duration}</p>
            <button class="download-btn">Play</button>
        </div>
    `).join('');
}

function loadVideos() {
    const grid = document.getElementById('videos-grid');
    const videos = [
        { title: 'Piano Posture Basics', instructor: 'Ms. Johnson', duration: '8:15' },
        { title: 'Reading Sheet Music', instructor: 'Mr. Davis', duration: '12:30' },
        { title: 'Jazz History Overview', instructor: 'Ms. Williams', duration: '18:45' }
    ];
    
    grid.innerHTML = videos.map(video => `
        <div class="resource-card">
            <h4>${video.title}</h4>
            <p>Instructor: ${video.instructor}</p>
            <p>Duration: ${video.duration}</p>
            <button class="download-btn">Watch</button>
        </div>
    `).join('');
}

function loadProfile() {
    // Pre-fill form with current user data
    if (currentStudent) {
        document.getElementById('first-name').value = currentStudent.firstName || '';
        document.getElementById('last-name').value = currentStudent.lastName || '';
        document.getElementById('email').value = currentStudent.email || '';
        document.getElementById('instrument').value = currentStudent.instrument || '';
        document.getElementById('level').value = currentStudent.level || 'beginner';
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
            currentStudent = user;
            loadUserProfile(user.uid);
        } else {
            window.location.href = 'index.html';
        }
    });
}

function loadUserProfile(uid) {
    firebase.firestore().collection('students').doc(uid).get()
        .then((doc) => {
            if (doc.exists) {
                currentStudent = { ...currentStudent, ...doc.data() };
                displayUserInfo();
            }
        });
}

function updateFirebaseProfile(profileData) {
    const uid = firebase.auth().currentUser.uid;
    return firebase.firestore().collection('students').doc(uid).update(profileData);
}
*/
