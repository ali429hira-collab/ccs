// ==========================================
// CCS LEARNING - MAIN SCRIPT
// ==========================================

// Sound Effect Function
const clickSound = document.getElementById('click-sound');

function playSound() {
    if (clickSound) {
        clickSound.currentTime = 0; // Reset sound to start
        clickSound.play().catch(e => console.log('Audio play failed:', e));
    }
}

// Attach sound to all animated buttons
document.addEventListener('DOMContentLoaded', () => {
    const animatedBtns = document.querySelectorAll('.animated-btn');
    animatedBtns.forEach(btn => {
        btn.addEventListener('click', playSound);
    });
});


// Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// Check local storage for saved theme
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggleBtn.addEventListener('click', () => {
    playSound();
    let theme = document.body.getAttribute('data-theme');
    if (theme === 'dark') {
        document.body.removeAttribute('data-theme');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});


// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    playSound();
});

// Demo functionality for Student Progress (Live Score Board Demo)
setTimeout(() => {
    const progressBar = document.getElementById('student-progress');
    if (progressBar) {
        // Read progress from localStorage or default to 40%
        const savedProgress = localStorage.getItem('progress') || '40';
        progressBar.style.width = savedProgress + '%';
        progressBar.innerText = savedProgress + '%';
    }
}, 1000); // Updates 1 second after page load

// Update Login Button with Username
document.addEventListener('DOMContentLoaded', () => {
    const studentName = localStorage.getItem('studentName');
    const loginBtn = document.querySelector('.login-btn');
    
    if (studentName && loginBtn) {
        // Change button text to username
        loginBtn.innerHTML = `<i class="fa-solid fa-user-astronaut"></i> Hi, ${studentName}!`;
        loginBtn.href = "#"; // Prevent going to login page again
        
        // Add logout functionality
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const logout = confirm("Do you want to logout?");
            if (logout) {
                localStorage.removeItem('studentName');
                localStorage.removeItem('sessionStartTime'); // Stop timer
                window.location.reload(); // Reload the page to reset
            }
        });
    }
});

// Global Timer Logic
let sessionInterval;

function startGlobalTimer() {
    playSound(); // play sound first
    
    // Always restart timer when clicking start
    localStorage.setItem('sessionStartTime', Date.now());
    
    resumeGlobalTimer();
}

function resumeGlobalTimer() {
    const timerDiv = document.getElementById('global-timer');
    if (!timerDiv) return;
    
    const startTimeStr = localStorage.getItem('sessionStartTime');
    if (!startTimeStr) {
        timerDiv.style.display = 'none'; // Hide if not started
        return;
    }

    timerDiv.style.display = 'block'; // Show if started
    const startTime = parseInt(startTimeStr, 10);
    
    if (sessionInterval) clearInterval(sessionInterval);
    
    // Start counting based on exact elapsed time
    sessionInterval = setInterval(() => {
        const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
        const mins = Math.floor(elapsedSeconds / 60).toString().padStart(2, '0');
        const secs = (elapsedSeconds % 60).toString().padStart(2, '0');
        timerDiv.innerText = `Session: ${mins}:${secs}`;
    }, 1000);
}

// Auto-resume timer on any page load if it was started
document.addEventListener('DOMContentLoaded', () => {
    resumeGlobalTimer();
});
