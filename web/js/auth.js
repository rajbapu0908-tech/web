// Simple localStorage-based authentication
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

function login(email, password) {
    // In real app, validate against backend
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('Login successful!');
        window.location.href = '../index.html';
        return true;
    }
    return false;
}

function register(name, email, phone, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return false;
    }

    const newUser = { id: Date.now(), name, email, phone, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    showNotification('Registration successful!');
    window.location.href = '../index.html';
    return true;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
}