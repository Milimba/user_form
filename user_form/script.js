document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Get the values from the input fields
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple validation check
    if (username === '' || password === '') {
        alert('Please fill in both the username and password fields.');
    } else {
        // You would typically send this data to a server here
        alert('Login successful! (Username: ' + username + ')');
        // Example: window.location.href = 'dashboard.html';
    }
});