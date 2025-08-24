// Initialize AOS (Animate On Scroll)
AOS.init({
  duration: 1000,
  once: true,
  offset: 100
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.background = '#fff';
    navbar.style.backdropFilter = 'none';
  }
});

// Add hover effects to cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Login Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
  const loginModal = document.getElementById('login-modal');
  const loginBtn = document.getElementById('instructor-login-btn');
  const closeBtn = document.querySelector('.close-btn');
  const loginForm = document.getElementById('login-form');
  const loadingSpinner = document.getElementById('loading-spinner');
  const errorMessage = document.getElementById('error-message');

  // Open login modal
  if (loginBtn) {
    loginBtn.addEventListener('click', function(e) {
      e.preventDefault();
      loginModal.style.display = 'block';
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
  }

  // Close login modal
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      closeModal();
    });
  }

  // Close modal when clicking outside
  window.addEventListener('click', function(e) {
    if (e.target === loginModal) {
      closeModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && loginModal.style.display === 'block') {
      closeModal();
    }
  });

  // Handle login form submission
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleLogin();
    });
  }

  // Handle forgot password
  const forgotPasswordLink = document.getElementById('forgot-password');
  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', function(e) {
      e.preventDefault();
      handleForgotPassword();
    });
  }

  // Handle create account
  const createAccountLink = document.getElementById('create-account');
  if (createAccountLink) {
    createAccountLink.addEventListener('click', function(e) {
      e.preventDefault();
      handleCreateAccount();
    });
  }

  function closeModal() {
    loginModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearForm();
  }

  function clearForm() {
    loginForm.reset();
    errorMessage.style.display = 'none';
    loadingSpinner.style.display = 'none';
    loginForm.style.display = 'block';
  }

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    loadingSpinner.style.display = 'none';
    loginForm.style.display = 'block';
  }

  function showLoading() {
    loginForm.style.display = 'none';
    errorMessage.style.display = 'none';
    loadingSpinner.style.display = 'block';
  }

  function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Basic validation
    if (!email || !password) {
      showError('Please fill in all fields.');
      return;
    }

    if (!isValidEmail(email)) {
      showError('Please enter a valid email address.');
      return;
    }

    showLoading();

    // Simulate authentication (replace with Firebase authentication)
    setTimeout(() => {
      // For demo purposes, accept any email/password combination
      // In production, this would use Firebase Auth
      if (email.includes('@') && password.length >= 6) {
        // Store instructor data (temporary - replace with Firebase)
        const instructorData = {
          email: email,
          name: email.split('@')[0], // Use email prefix as name for demo
          firstName: email.split('@')[0],
          lastName: 'Instructor',
          loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('instructorData', JSON.stringify(instructorData));
        
        // Redirect to instructor portal
        window.location.href = 'instructor-portal.html';
      } else {
        showError('Invalid email or password. Password must be at least 6 characters.');
      }
    }, 2000); // Simulate network delay
  }

  function handleForgotPassword() {
    const email = prompt('Please enter your email address:');
    if (email && isValidEmail(email)) {
      alert('Password reset instructions have been sent to your email.');
      // In production: firebase.auth().sendPasswordResetEmail(email)
    } else if (email) {
      alert('Please enter a valid email address.');
    }
  }

  function handleCreateAccount() {
    alert('Please contact the Detroit Institute of Music administration to request instructor access. Email: admin@detroitinstituteofmusic.org');
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Student Login Modal Functionality
  const studentLoginModal = document.getElementById('student-login-modal');
  const studentLoginBtn = document.getElementById('student-login-btn');
  const studentCloseBtn = document.querySelector('.student-close-btn');
  const studentLoginForm = document.getElementById('student-login-form');
  const studentLoadingSpinner = document.getElementById('student-loading-spinner');
  const studentErrorMessage = document.getElementById('student-error-message');

  // Open student login modal
  if (studentLoginBtn) {
    studentLoginBtn.addEventListener('click', function(e) {
      e.preventDefault();
      studentLoginModal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  }

  // Close student login modal
  if (studentCloseBtn) {
    studentCloseBtn.addEventListener('click', function() {
      closeStudentModal();
    });
  }

  // Close student modal when clicking outside
  window.addEventListener('click', function(e) {
    if (e.target === studentLoginModal) {
      closeStudentModal();
    }
  });

  // Close student modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && studentLoginModal.style.display === 'block') {
      closeStudentModal();
    }
  });

  // Handle student login form submission
  if (studentLoginForm) {
    studentLoginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleStudentLogin();
    });
  }

  // Handle student forgot password
  const studentForgotPasswordLink = document.getElementById('student-forgot-password');
  if (studentForgotPasswordLink) {
    studentForgotPasswordLink.addEventListener('click', function(e) {
      e.preventDefault();
      handleStudentForgotPassword();
    });
  }

  // Handle student registration
  const studentRegisterLink = document.getElementById('student-register');
  if (studentRegisterLink) {
    studentRegisterLink.addEventListener('click', function(e) {
      e.preventDefault();
      handleStudentRegister();
    });
  }

  function closeStudentModal() {
    studentLoginModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearStudentForm();
  }

  function clearStudentForm() {
    studentLoginForm.reset();
    studentErrorMessage.style.display = 'none';
    studentLoadingSpinner.style.display = 'none';
    studentLoginForm.style.display = 'block';
  }

  function showStudentError(message) {
    studentErrorMessage.textContent = message;
    studentErrorMessage.style.display = 'block';
    studentLoadingSpinner.style.display = 'none';
    studentLoginForm.style.display = 'block';
  }

  function showStudentLoading() {
    studentLoginForm.style.display = 'none';
    studentErrorMessage.style.display = 'none';
    studentLoadingSpinner.style.display = 'block';
  }

  function handleStudentLogin() {
    const email = document.getElementById('student-email').value;
    const password = document.getElementById('student-password').value;

    // Basic validation
    if (!email || !password) {
      showStudentError('Please fill in all fields.');
      return;
    }

    if (!isValidEmail(email)) {
      showStudentError('Please enter a valid email address.');
      return;
    }

    showStudentLoading();

    // Simulate authentication (replace with Firebase authentication)
    setTimeout(() => {
      // For demo purposes, accept any email/password combination
      // In production, this would use Firebase Auth
      if (email.includes('@') && password.length >= 6) {
        // Store student data (temporary - replace with Firebase)
        const studentData = {
          email: email,
          name: email.split('@')[0], // Use email prefix as name for demo
          firstName: email.split('@')[0],
          lastName: 'Student',
          instrument: 'piano', // Default for demo
          level: 'beginner',
          loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('studentData', JSON.stringify(studentData));
        
        // Redirect to student portal
        window.location.href = 'student-portal.html';
      } else {
        showStudentError('Invalid email or password. Password must be at least 6 characters.');
      }
    }, 2000); // Simulate network delay
  }

  function handleStudentForgotPassword() {
    const email = prompt('Please enter your email address:');
    if (email && isValidEmail(email)) {
      alert('Password reset instructions have been sent to your email.');
      // In production: firebase.auth().sendPasswordResetEmail(email)
    } else if (email) {
      alert('Please enter a valid email address.');
    }
  }

  function handleStudentRegister() {
    alert('Welcome! Please contact the Detroit Institute of Music to register for classes. Email: info@detroitinstituteofmusic.org or call (313) 555-MUSIC');
  }
});

// Firebase Integration (to be implemented)
/*
// Firebase configuration object (replace with your config)
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Authentication
function authenticateWithFirebase(email, password) {
  return firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      return user;
    })
    .catch((error) => {
      throw new Error(error.message);
    });
}

// Firebase Firestore operations
function getUserProfile(uid) {
  return firebase.firestore().collection('instructors').doc(uid).get()
    .then((doc) => {
      if (doc.exists) {
        return doc.data();
      } else {
        throw new Error('Instructor profile not found');
      }
    });
}
*/
