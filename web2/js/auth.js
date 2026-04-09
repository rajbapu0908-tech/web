let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
const getBasePathAuth = () => window.location.pathname.includes('/pages/') ? '../' : './';

// 🛠️ FIXED: Added the missing updateAuthUI function!
function updateAuthUI() {
    const authArea = document.getElementById('authArea');
    if (!authArea) return;

    const basePath = window.location.pathname.includes('/pages/') ? '' : 'pages/';

    if (currentUser) {
        authArea.innerHTML = `
            <span style="margin-right: 15px; font-weight: 500; color: #ff6b35;">Hi, ${currentUser.name}</span>
            <button onclick="logout()" class="btn btn-outline" style="padding: 5px 15px;">Logout</button>
        `;
    } else {
        authArea.innerHTML = `
            <a href="${basePath}login.html" class="btn btn-outline" style="padding: 5px 15px; margin-right: 5px;">Login</a>
            <a href="${basePath}register.html" class="btn btn-primary" style="padding: 5px 15px;">Register</a>
        `;
    }
}

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert('Login successful!');
        window.location.href = getBasePathAuth() + 'index.html';
    } else {
        alert('Invalid email or password!');
    }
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

    alert('Registration successful!');
    window.location.href = getBasePathAuth() + 'index.html';
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    window.location.href = getBasePathAuth() + 'index.html';
}