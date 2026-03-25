
let currentAuthType = '';

function showModal(type) {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
    currentAuthType = type;
   
    document.getElementById('modal-title').innerText = type === 'signin' ? 'Create Account' : 'Welcome Back';
    document.getElementById('modal-message').style.display = 'none';
    document.getElementById('auth-form').reset();
}

function handleAuth(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const messageElement = document.getElementById('modal-message');
    const form = document.getElementById('auth-form');

    if(!username || !password) {
        messageElement.innerText = '❌ Please fill in all fields.';
        messageElement.style.display = 'block';
        messageElement.style.background = '#fee2e2';
        messageElement.style.borderColor = '#ef4444';
        messageElement.style.color = '#742a2a';
        return;
    }

    if(password.length < 6) {
        messageElement.innerText = '❌ Password must be at least 6 characters.';
        messageElement.style.display = 'block';
        messageElement.style.background = '#fee2e2';
        messageElement.style.borderColor = '#ef4444';
        messageElement.style.color = '#742a2a';
        return;
    }

    // Store credentials in localStorage (demo purpose)
    localStorage.setItem('user', JSON.stringify({
        username: username,
        email: username,
        timestamp: new Date().toISOString()
    }));

    messageElement.innerText = `✅ ${currentAuthType === 'signin' ? 'Account created' : 'Logged in'} successfully as ${username}!`;
    messageElement.style.display = 'block';
    messageElement.style.background = '#d1fae5';
    messageElement.style.borderColor = '#10b981';
    messageElement.style.color = '#065f46';
    
    form.style.display = 'none';
    
    setTimeout(() => {
        closeModal();
        form.style.display = 'flex';
    }, 2000);
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
    document.getElementById('auth-form').reset();
    document.getElementById('auth-form').style.display = 'flex';
    document.getElementById('modal-message').style.display = 'none';
}

window.onclick = function(e) {
    const modal = document.getElementById('modal');
    if(e.target === modal) {
        modal.style.display = 'none';
        document.getElementById('auth-form').reset();
        document.getElementById('auth-form').style.display = 'flex';
        document.getElementById('modal-message').style.display = 'none';
    }
}

