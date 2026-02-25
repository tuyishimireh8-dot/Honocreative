const API_URL = 'http://localhost:5000/api';

// Toggle between login and register forms
function toggleForm() {
    document.getElementById('loginForm').classList.toggle('active');
    document.getElementById('registerForm').classList.toggle('active');
    document.getElementById('loginError').style.display = 'none';
    document.getElementById('registerError').style.display = 'none';
    document.getElementById('loginSuccess').style.display = 'none';
    document.getElementById('registerSuccess').style.display = 'none';
}

// Handle Login
document.getElementById('loginFormElement').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        document.getElementById('loginLoading').style.display = 'block';
        document.getElementById('loginBtn').disabled = true;
        document.getElementById('loginError').style.display = 'none';

        const response = await fetch(`${API_URL}/admin/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            localStorage.setItem('adminToken', data.token);
            localStorage.setItem('adminEmail', email);
            document.getElementById('loginSuccess').textContent = 'Login successful! Redirecting...';
            document.getElementById('loginSuccess').style.display = 'block';
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            document.getElementById('loginError').textContent = data.message || 'Login failed';
            document.getElementById('loginError').style.display = 'block';
        }
    } catch (error) {
        document.getElementById('loginError').textContent = error.message;
        document.getElementById('loginError').style.display = 'block';
    } finally {
        document.getElementById('loginLoading').style.display = 'none';
        document.getElementById('loginBtn').disabled = false;
    }
});

// Handle Register
document.getElementById('registerFormElement').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        document.getElementById('registerError').textContent = 'Passwords do not match';
        document.getElementById('registerError').style.display = 'block';
        return;
    }

    try {
        document.getElementById('registerLoading').style.display = 'block';
        document.getElementById('registerBtn').disabled = true;
        document.getElementById('registerError').style.display = 'none';

        const response = await fetch(`${API_URL}/admin/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            localStorage.setItem('adminToken', data.token);
            localStorage.setItem('adminEmail', email);
            document.getElementById('registerSuccess').textContent = 'Account created successfully! Redirecting...';
            document.getElementById('registerSuccess').style.display = 'block';
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            document.getElementById('registerError').textContent = data.message || 'Registration failed';
            document.getElementById('registerError').style.display = 'block';
        }
    } catch (error) {
        document.getElementById('registerError').textContent = error.message;
        document.getElementById('registerError').style.display = 'block';
    } finally {
        document.getElementById('registerLoading').style.display = 'none';
        document.getElementById('registerBtn').disabled = false;
    }
});

// Check if already logged in
window.addEventListener('load', () => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        window.location.href = 'dashboard.html';
    }
});
