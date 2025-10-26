// Check if already logged in
if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    window.location.href = 'admin-panel.html';
}

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const password = document.getElementById('password').value;
    const storedPassword = localStorage.getItem('adminPassword') || 'admin123';
    const errorMessage = document.getElementById('errorMessage');

    if (password === storedPassword) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        window.location.href = 'admin-panel.html';
    } else {
        errorMessage.textContent = 'Incorrect password. Please try again.';
        document.getElementById('password').value = '';
    }
});
