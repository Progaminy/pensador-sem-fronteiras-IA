// UI Utilities

function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock.querySelector('code').textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = '✅ Copiado!';
        button.style.background = '#00ff00';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 2000);
    }).catch(err => {
        // Fallback para navegadores antigos
        const textArea = document.createElement('textarea');
        textArea.value = code;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        button.textContent = '✅ Copiado!';
        setTimeout(() => {
            button.textContent = '📋 Copiar';
        }, 2000);
    });
}

function shareCode(platform, button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock.querySelector('code').textContent;
    const title = document.getElementById('contentTitle').textContent;
    
    const message = `🧠 Pensador Sem Fronteira\n\n${title}:\n\n${code}\n\nCompartilhado via Pensador Sem Fronteira IA`;
    const encodedMessage = encodeURIComponent(message);
    
    let url;
    switch(platform) {
        case 'whatsapp':
            url = `https://wa.me/?text=${encodedMessage}`;
            break;
        case 'sms':
            url = `sms:?body=${encodedMessage}`;
            break;
        case 'telegram':
            url = `https://t.me/share/url?url=${window.location.href}&text=${encodedMessage}`;
            break;
    }
    
    window.open(url, '_blank');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Toggle stylesheet
    const stylesheet = document.getElementById('theme-stylesheet');
    if (newTheme === 'dark') {
        stylesheet.href = 'css/dark-theme.css';
    } else {
        stylesheet.href = 'css/light-theme.css';
    }
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const html = document.documentElement;
    html.setAttribute('data-theme', savedTheme);
    
    const stylesheet = document.getElementById('theme-stylesheet');
    if (savedTheme === 'dark') {
        stylesheet.href = 'css/dark-theme.css';
    }
}

function loadProfileImage() {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        const profileImg = document.querySelector('.profile-image');
        profileImg.innerHTML = `<img src="${savedImage}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
    }
}

function updateProfileImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const profileImg = document.querySelector('.profile-image');
            profileImg.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
            localStorage.setItem('profileImage', e.target.result);
        };
        reader.readAsDataURL(file);
    }
}