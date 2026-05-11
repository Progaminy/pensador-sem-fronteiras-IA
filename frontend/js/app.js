// ===== APLICAÇÃO PRINCIPAL =====
document.addEventListener('DOMContentLoaded', function () {
    console.log('🚀 Inicializando Pensador Sem Fronteira...');

    // Verificar login primeiro
    checkLoginStatus();

    // Inicializar componentes
    initBasicFunctions();
    initModeButtons();
    initThemeToggle();
    initProfileImage();
    initChatButtons();
    initNewChatButton();
    initNavigationButtons();
    initModalButtons();
    initLogoutButton();
    initLoginButton();
    initMessageInput();

    // Carregar configurações
    loadSettings();

    console.log('✅ Sistema inicializado!');
});

// ===== VERIFICAÇÃO DE LOGIN =====
function checkLoginStatus() {
    const userData = localStorage.getItem('pensador_user');

    if (!userData) {
        showLoginScreen();
        disableApp();
    } else {
        const user = JSON.parse(userData);
        updateUserUI(user);
        enableApp(user);
    }
}

function disableApp() {
    const chatMain = document.querySelector('.chat-main');
    const inputContainer = document.querySelector('.input-container');
    if (chatMain) {
        chatMain.style.pointerEvents = 'none';
        chatMain.style.opacity = '0.5';
    }
    if (inputContainer) {
        inputContainer.style.pointerEvents = 'none';
        inputContainer.style.opacity = '0.5';
    }
}

function enableApp(user) {
    const chatMain = document.querySelector('.chat-main');
    const inputContainer = document.querySelector('.input-container');
    if (chatMain) {
        chatMain.style.pointerEvents = 'auto';
        chatMain.style.opacity = '1';
    }
    if (inputContainer) {
        inputContainer.style.pointerEvents = 'auto';
        inputContainer.style.opacity = '1';
    }
    configureAvailableModes(user);
}

function configureAvailableModes(user) {
    const normalBtn = document.querySelector('[data-mode="normal"]');
    const fallbackBtn = document.querySelector('[data-mode="fallback"]');

    if (user.isCreator) {
        if (normalBtn) {
            normalBtn.style.opacity = '1';
            normalBtn.style.pointerEvents = 'auto';
            normalBtn.title = 'Modo Normal disponível';
        }
        if (fallbackBtn) {
            fallbackBtn.style.opacity = '1';
            fallbackBtn.style.pointerEvents = 'auto';
            fallbackBtn.title = 'Modo Fallback disponível';
            fallbackBtn.innerHTML = '<span class="mode-icon">🧠</span><div class="mode-info"><strong>Fallback</strong><small>Offline</small></div><span class="mode-status offline"></span>';
        }
    } else {
        if (normalBtn) {
            normalBtn.style.opacity = '1';
            normalBtn.style.pointerEvents = 'auto';
            normalBtn.title = 'Modo Normal disponível';
        }
        if (fallbackBtn) {
            fallbackBtn.style.opacity = '0.4';
            fallbackBtn.style.pointerEvents = 'none';
            fallbackBtn.title = '🔐 Exclusivo do Pensador Sem Fronteira';
            fallbackBtn.innerHTML = '<span class="mode-icon">🔒</span><div class="mode-info"><strong>Fallback</strong><small>Restrito</small></div><span class="mode-status offline"></span>';
        }
    }
}

// ===== FUNÇÕES BÁSICAS =====
function initBasicFunctions() {
    window.addEventListener('click', function (e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(function (m) {
                m.style.display = 'none';
            });
        }
    });
}

// ===== TELA DE LOGIN =====
function showLoginScreen() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'flex';
        const emailInput = document.getElementById('loginEmail');
        if (emailInput) emailInput.focus();
    }
}

// ===== ABAS LOGIN/CADASTRO =====
function switchTab(tab) {
    const tabLogin = document.getElementById('tabLogin');
    const tabCadastro = document.getElementById('tabCadastro');
    const loginActions = document.getElementById('loginActions');
    const cadastroActions = document.getElementById('cadastroActions');
    const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');
    const nameGroup = document.getElementById('nameGroup');
    const loginSubtitle = document.getElementById('loginSubtitle');
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');

    if (tab === 'login') {
        if (tabLogin) tabLogin.classList.add('active');
        if (tabCadastro) tabCadastro.classList.remove('active');
        if (loginActions) loginActions.style.display = 'block';
        if (cadastroActions) cadastroActions.style.display = 'none';
        if (confirmPasswordGroup) confirmPasswordGroup.style.display = 'none';
        if (nameGroup) nameGroup.style.display = 'none';
        if (loginSubtitle) loginSubtitle.textContent = 'Faça login para continuar';
        if (switchToRegister) switchToRegister.style.display = 'block';
        if (switchToLogin) switchToLogin.style.display = 'none';
    } else {
        if (tabCadastro) tabCadastro.classList.add('active');
        if (tabLogin) tabLogin.classList.remove('active');
        if (loginActions) loginActions.style.display = 'none';
        if (cadastroActions) cadastroActions.style.display = 'block';
        if (confirmPasswordGroup) confirmPasswordGroup.style.display = 'block';
        if (nameGroup) nameGroup.style.display = 'block';
        if (loginSubtitle) loginSubtitle.textContent = 'Crie sua conta gratuitamente';
        if (switchToRegister) switchToRegister.style.display = 'none';
        if (switchToLogin) switchToLogin.style.display = 'block';
    }

    clearLoginFields();
}

function clearLoginFields() {
    const fields = ['loginEmail', 'loginPassword', 'creatorCode', 'confirmPassword', 'userName'];
    fields.forEach(function (id) {
        const field = document.getElementById(id);
        if (field) field.value = '';
    });
}

// ===== LOGIN =====
function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email) {
        alert('⚠️ Digite seu email ou telefone!');
        return;
    }

    if (!password) {
        alert('⚠️ Digite sua senha!');
        return;
    }

    const isEmail = email.includes('@') && email.includes('.');
    const isPhone = /^[\d\+\-\(\) ]{8,}$/.test(email);

    if (!isEmail && !isPhone) {
        alert('⚠️ Digite um email válido ou telefone!');
        return;
    }

    const users = JSON.parse(localStorage.getItem('pensador_users') || '[]');
    const user = users.find(function (u) {
        return u.email === email || u.phone === email;
    });

    if (!user) {
        alert('❌ Usuário não encontrado!\n\nClique em "Cadastro" para criar uma conta.');
        return;
    }

    if (user.password !== password) {
        alert('❌ Senha incorreta!');
        return;
    }

    completeLogin(user);
}

// ===== CADASTRO =====
function handleRegister() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const confirmPassword = document.getElementById('confirmPassword')?.value.trim() || '';
    const userName = document.getElementById('userName')?.value.trim() || '';
    const creatorCode = document.getElementById('creatorCode')?.value.trim() || '';

    if (!email) {
        alert('⚠️ Digite seu email ou telefone!');
        return;
    }

    const isEmail = email.includes('@') && email.includes('.');
    const isPhone = /^[\d\+\-\(\) ]{8,}$/.test(email);

    if (!isEmail && !isPhone) {
        alert('⚠️ Digite um email válido ou telefone!');
        return;
    }

    if (!password) {
        alert('⚠️ Crie uma senha!');
        return;
    }

    if (password.length < 6) {
        alert('⚠️ A senha deve ter pelo menos 6 caracteres!');
        return;
    }

    if (password !== confirmPassword) {
        alert('❌ As senhas não coincidem!');
        return;
    }

    const users = JSON.parse(localStorage.getItem('pensador_users') || '[]');

    if (users.find(function (u) {
        return u.email === email || u.phone === email;
    })) {
        alert('❌ Este email/telefone já está cadastrado!');
        switchTab('login');
        return;
    }

    const isCreator = (creatorCode === 'PENSADOR2024');

    const newUser = {
        id: Date.now(),
        email: isEmail ? email : '',
        phone: isPhone ? email : '',
        password: password,
        name: userName || (isEmail ? email.split('@')[0] : 'Usuário'),
        isCreator: isCreator,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('pensador_users', JSON.stringify(users));

    if (isCreator) {
        alert('👑 Conta de PENSADOR criada com sucesso!\n\nVocê tem acesso a TODOS os modos!');
    } else {
        alert('✅ Conta criada com sucesso!\n\nBem-vindo ao Pensador Sem Fronteira!');
    }

    completeLogin(newUser);
}

function completeLogin(user) {
    localStorage.setItem('pensador_user', JSON.stringify(user));
    updateUserUI(user);
    enableApp(user);
    document.getElementById('loginModal').style.display = 'none';
    clearLoginFields();
    activateNormalMode();

    if (user.isCreator) {
        showSystemMessage('👑 Bem-vindo, Pensador! Todos os modos liberados.', 'success');
    } else {
        showSystemMessage('✅ Bem-vindo, ' + (user.name || 'Usuário') + '! Modo Normal ativado.', 'success');
    }
}

function updateUserUI(user) {
    const userInfo = document.getElementById('userInfo');
    const loginBtn = document.getElementById('showLoginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const usernameDisplay = document.getElementById('usernameDisplay');
    const userBadge = document.getElementById('userBadge');

    if (userInfo) userInfo.style.display = 'flex';
    if (loginBtn) loginBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'block';
    if (usernameDisplay) usernameDisplay.textContent = user.name || user.email || user.phone || 'Usuário';

    if (userBadge) {
        if (user.isCreator) {
            userBadge.textContent = '👑 Pensador';
            userBadge.style.background = 'linear-gradient(135deg, #f39c12, #e74c3c)';
        } else {
            userBadge.textContent = '👤 Usuário';
            userBadge.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        }
        userBadge.style.color = 'white';
        userBadge.style.padding = '4px 12px';
        userBadge.style.borderRadius = '20px';
        userBadge.style.fontSize = '0.8rem';
        userBadge.style.fontWeight = '600';
    }
}

// ===== LOGOUT =====
function initLogoutButton() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) return;

    logoutBtn.addEventListener('click', function () {
        if (confirm('Tem certeza que deseja sair?')) {
            localStorage.removeItem('pensador_user');
            localStorage.removeItem('fallback_authenticated');
            localStorage.removeItem('pensador_mode');

            const userInfo = document.getElementById('userInfo');
            const loginBtn = document.getElementById('showLoginBtn');
            const logoutBtnEl = document.getElementById('logoutBtn');

            if (userInfo) userInfo.style.display = 'none';
            if (loginBtn) loginBtn.style.display = 'block';
            if (logoutBtnEl) logoutBtnEl.style.display = 'none';

            activateNormalMode();
            if (typeof chat !== 'undefined') chat.clearChat();
            disableApp();
            showLoginScreen();
            showSystemMessage('👋 Até logo!', 'info');
        }
    });
}

function initLoginButton() {
    const loginBtn = document.getElementById('showLoginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', showLoginScreen);
    }
}

// ===== BOTÕES DE MODO =====
function initModeButtons() {
    document.querySelectorAll('.mode-option').forEach(function (button) {
        button.addEventListener('click', function () {
            const userData = localStorage.getItem('pensador_user');
            if (!userData) {
                showLoginScreen();
                return;
            }

            const user = JSON.parse(userData);
            const mode = this.dataset.mode;

            if (mode === 'normal') {
                activateNormalMode();
            } else if (mode === 'fallback') {
                if (!user.isCreator) {
                    showRestrictedModal();
                    return;
                }
                if (!localStorage.getItem('fallback_authenticated')) {
                    showFallbackAuthModal();
                    return;
                }
                enableFallbackMode();
            }
        });
    });
}

function activateNormalMode() {
    document.querySelectorAll('.mode-option').forEach(function (btn) {
        btn.classList.remove('active');
        if (btn.dataset.mode === 'normal') btn.classList.add('active');
    });

    const statusDot = document.querySelector('.status-dot');
    const statusText = document.getElementById('chatStatusText');
    if (statusDot) {
        statusDot.className = 'status-dot active';
        statusDot.style.background = '#39ff14';
        statusDot.style.boxShadow = '0 0 10px #39ff14';
    }
    if (statusText) statusText.textContent = 'Pensador IA Online (Gemini)';

    const knowledgeMenu = document.querySelector('.knowledge-menu');
    if (knowledgeMenu) knowledgeMenu.style.display = 'none';

    if (typeof chat !== 'undefined') chat.setMode('normal');
    localStorage.setItem('pensador_mode', 'normal');
    showSystemMessage('🤖 Modo Normal ativado!', 'info');
}

function enableFallbackMode() {
    document.querySelectorAll('.mode-option').forEach(function (btn) {
        btn.classList.remove('active');
        if (btn.dataset.mode === 'fallback') btn.classList.add('active');
    });

    const statusDot = document.querySelector('.status-dot');
    const statusText = document.getElementById('chatStatusText');
    if (statusDot) {
        statusDot.className = 'status-dot inactive';
        statusDot.style.background = '#ff073a';
        statusDot.style.boxShadow = '0 0 10px #ff073a';
    }
    if (statusText) statusText.textContent = 'Pensador Offline (Fallback)';

    const knowledgeMenu = document.querySelector('.knowledge-menu');
    if (knowledgeMenu) knowledgeMenu.style.display = 'block';

    if (typeof chat !== 'undefined') chat.setMode('fallback');
    localStorage.setItem('pensador_mode', 'fallback');
    showSystemMessage('🧠 Modo Fallback ativado! Biblioteca disponível.', 'info');
}

// ===== TEMA =====
function initThemeToggle() {
    const themeBtn = document.getElementById('themeToggleBtn');
    if (!themeBtn) return;

    themeBtn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('pensador_theme', newTheme);

        const icon = themeBtn.querySelector('.toggle-icon');
        const text = themeBtn.querySelector('.toggle-text');
        if (icon) icon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        if (text) text.textContent = newTheme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
    });
}

// ===== FOTO DE PERFIL =====
function initProfileImage() {
    const avatar = document.getElementById('profileAvatar');
    const upload = document.getElementById('imageUpload');
    const trigger = document.getElementById('profileTrigger');

    if (!avatar || !upload || !trigger) return;

    const saved = localStorage.getItem('profile_image');
    if (saved) {
        avatar.innerHTML = '<img src="' + saved + '" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">';
    }

    trigger.addEventListener('click', function () { upload.click(); });

    upload.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function (ev) {
                avatar.innerHTML = '<img src="' + ev.target.result + '" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">';
                localStorage.setItem('profile_image', ev.target.result);
                showSystemMessage('📸 Foto atualizada!', 'info');
            };
            reader.readAsDataURL(file);
        }
    });
}

// ===== BOTÕES DO CHAT =====
function initChatButtons() {
    const clearBtn = document.getElementById('clearChat');
    if (clearBtn) {
        clearBtn.addEventListener('click', function () {
            if (confirm('Limpar todo o histórico do chat?')) {
                if (typeof chat !== 'undefined') chat.clearChat();
                showSystemMessage('🗑️ Chat limpo!', 'info');
            }
        });
    }

    const exportBtn = document.getElementById('exportChat');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportConversation);
    }
}

function exportConversation() {
    if (typeof chat === 'undefined' || !chat.messages || chat.messages.length === 0) {
        alert('Não há mensagens para exportar!');
        return;
    }

    let text = '🧠 Pensador Sem Fronteira\n' + '='.repeat(50) + '\n\n';
    chat.messages.forEach(function (msg) {
        text += (msg.type === 'user' ? '👤 Você' : '🤖 Pensador') + ':\n';
        text += msg.content + '\n\n' + '-'.repeat(30) + '\n\n';
    });
    text += 'Exportado em: ' + new Date().toLocaleString();

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chat-pensador-' + Date.now() + '.txt';
    a.click();
    URL.revokeObjectURL(url);
    showSystemMessage('📥 Chat exportado!', 'info');
}

function initNewChatButton() {
    const btn = document.getElementById('newChatBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
        if (typeof chat !== 'undefined') chat.clearChat();
        showSystemMessage('💬 Novo chat iniciado!', 'info');
    });
}

// ===== NAVEGAÇÃO DAS BIBLIOTECAS (CHAT) =====
function initNavigationButtons() {
    document.querySelectorAll('.nav-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
            showTopicOptions(this.dataset.topic);
        });
    });
}

function showTopicOptions(topic) {
    if (typeof knowledgeBase === 'undefined' || !knowledgeBase[topic]) {
        addMessageToChat('assistant', '❌ Tópico não encontrado.');
        return;
    }

    const category = knowledgeBase[topic];
    let html = '<div style="margin-bottom:15px;"><strong style="font-size:1.1rem;">' + category.title + '</strong>';
    html += '<p style="color:var(--text-secondary);margin-top:5px;">Escolha um tópico:</p></div>';
    html += '<div style="display:flex;flex-wrap:wrap;gap:10px;">';

    Object.entries(category.topics).forEach(function ([key, value]) {
        html += '<button class="topic-option-btn" onclick="showTopicContent(\'' + topic + '\',\'' + key + '\')" style="padding:12px 20px;border:2px solid var(--green);border-radius:25px;background:var(--bg-secondary);color:var(--text-primary);cursor:pointer;font-size:0.9rem;font-weight:500;transition:all 0.3s;" onmouseover="this.style.background=\'var(--green)\';this.style.color=\'white\';" onmouseout="this.style.background=\'var(--bg-secondary)\';this.style.color=\'var(--text-primary)\';">' + value.title + '</button>';
    });

    html += '</div>';
    addMessageToChat('assistant', html);
}

function showTopicContent(category, topicId) {
    if (!knowledgeBase[category] || !knowledgeBase[category].topics[topicId]) {
        addMessageToChat('assistant', '❌ Conteúdo não encontrado.');
        return;
    }

    addMessageToChat('assistant', knowledgeBase[category].topics[topicId].content);

    setTimeout(function () {
        attachCodeButtonsToChat();
    }, 100);

    setTimeout(function () {
        addMessageToChat('assistant', '<div style="text-align:center;color:var(--text-secondary);"><p>💡 <em>Escolha outra biblioteca ou digite sua pergunta!</em></p></div>');
    }, 500);
}

function addMessageToChat(type, content) {
    const container = document.getElementById('messagesContainer');
    if (!container) return;

    const welcome = container.querySelector('.welcome-message');
    if (welcome) welcome.style.display = 'none';

    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ' + type;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = content;
    msgDiv.appendChild(contentDiv);

    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = new Date().toLocaleTimeString();
    msgDiv.appendChild(timeDiv);

    container.appendChild(msgDiv);
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });

    if (typeof chat !== 'undefined' && chat.messages) {
        chat.messages.push({ type: type, content: content, timestamp: new Date().toISOString() });
    }
}

function attachCodeButtonsToChat() {
    document.querySelectorAll('.message.assistant .message-content .code-block').forEach(function (block) {
        if (block.querySelector('.code-actions')) return;

        const actions = document.createElement('div');
        actions.className = 'code-actions';
        actions.style.cssText = 'display:flex;gap:8px;padding:10px 16px;background:#252525;border-top:1px solid #333;';

        const copyBtn = document.createElement('button');
        copyBtn.textContent = '📋 Copiar';
        copyBtn.style.cssText = 'padding:6px 12px;border:none;border-radius:6px;cursor:pointer;font-size:0.8rem;background:#39ff14;color:#000;';
        copyBtn.onclick = function () {
            const code = block.querySelector('code').textContent;
            navigator.clipboard.writeText(code).then(function () {
                copyBtn.textContent = '✅ Copiado!';
                setTimeout(function () { copyBtn.textContent = '📋 Copiar'; }, 2000);
            });
        };
        actions.appendChild(copyBtn);

        const waBtn = document.createElement('button');
        waBtn.textContent = '💬 WhatsApp';
        waBtn.style.cssText = 'padding:6px 12px;border:none;border-radius:6px;cursor:pointer;font-size:0.8rem;background:#25d366;color:white;';
        waBtn.onclick = function () {
            window.open('https://wa.me/?text=' + encodeURIComponent('🧠 Pensador Sem Fronteira\n\n' + block.querySelector('code').textContent), '_blank');
        };
        actions.appendChild(waBtn);

        const tgBtn = document.createElement('button');
        tgBtn.textContent = '📨 Telegram';
        tgBtn.style.cssText = 'padding:6px 12px;border:none;border-radius:6px;cursor:pointer;font-size:0.8rem;background:#0088cc;color:white;';
        tgBtn.onclick = function () {
            window.open('https://t.me/share/url?text=' + encodeURIComponent('🧠 Pensador Sem Fronteira\n\n' + block.querySelector('code').textContent), '_blank');
        };
        actions.appendChild(tgBtn);

        block.appendChild(actions);
    });
}

// ===== INPUT DE MENSAGEM =====
function initMessageInput() {
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');

    if (userInput) {
        userInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleUserMessage();
            }
        });
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', handleUserMessage);
    }
}

function handleUserMessage() {
    const input = document.getElementById('userInput');
    const text = input.value.trim();
    if (!text) return;

    const lowerText = text.toLowerCase();
    const categories = ['html', 'css', 'javascript', 'outros'];
    let foundCategory = null;

    for (var i = 0; i < categories.length; i++) {
        if (lowerText.includes(categories[i])) {
            foundCategory = categories[i];
            break;
        }
    }

    if (foundCategory && typeof knowledgeBase !== 'undefined' && knowledgeBase[foundCategory]) {
        const category = knowledgeBase[foundCategory];
        let foundTopic = null;

        for (var topicId in category.topics) {
            if (category.topics.hasOwnProperty(topicId)) {
                var topic = category.topics[topicId];
                if (lowerText.includes(topic.title.toLowerCase()) || lowerText.includes(topicId.replace(/-/g, ' '))) {
                    foundTopic = { category: foundCategory, topicId: topicId };
                    break;
                }
            }
        }

        addMessageToChat('user', text);
        input.value = '';

        if (foundTopic) {
            showTopicContent(foundTopic.category, foundTopic.topicId);
        } else {
            showTopicOptions(foundCategory);
        }
        return;
    }

    if (typeof chat !== 'undefined' && chat.sendMessage) {
        chat.sendMessage(text);
    }
}

// ===== MODAIS =====
function initModalButtons() {
    document.querySelectorAll('.modal-close, .btn-close-modal').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var modal = this.closest('.modal');
            if (modal) modal.style.display = 'none';
        });
    });

    const btnEntendi = document.querySelector('.btn-close-restricted');
    if (btnEntendi) {
        btnEntendi.addEventListener('click', function () {
            var modal = document.getElementById('fallbackRestrictedModal');
            if (modal) modal.style.display = 'none';
            showLoginScreen();
        });
    }

    const fallbackSubmit = document.getElementById('fallbackAuthSubmit');
    if (fallbackSubmit) {
        fallbackSubmit.addEventListener('click', handleFallbackAuth);
    }

    const fallbackCancel = document.getElementById('fallbackAuthCancel');
    if (fallbackCancel) {
        fallbackCancel.addEventListener('click', function () {
            var modal = document.getElementById('fallbackAuthModal');
            if (modal) modal.style.display = 'none';
        });
    }
}

function showRestrictedModal() {
    var modal = document.getElementById('fallbackRestrictedModal');
    if (modal) modal.style.display = 'flex';
}

function showFallbackAuthModal() {
    var modal = document.getElementById('fallbackAuthModal');
    if (modal) modal.style.display = 'flex';
}

function handleFallbackAuth() {
    var username = document.getElementById('fallbackUsername').value.trim();
    var code = document.getElementById('fallbackCode').value.trim();
    var user = JSON.parse(localStorage.getItem('pensador_user') || '{}');

    if (!user.isCreator) {
        alert('❌ Apenas o Pensador Sem Fronteira pode acessar!');
        document.getElementById('fallbackAuthModal').style.display = 'none';
        return;
    }

    if (username === user.name && code === 'PENSADOR2024') {
        localStorage.setItem('fallback_authenticated', 'true');
        document.getElementById('fallbackAuthModal').style.display = 'none';
        enableFallbackMode();
        showSystemMessage('✅ Fallback autenticado!', 'success');
    } else {
        alert('❌ Código incorreto! Restrito ao Pensador Sem Fronteira, o meu criador.');
    }
}

// ===== UTILITÁRIOS =====
function showSystemMessage(text, type) {
    var container = document.getElementById('messagesContainer');
    if (!container) return;

    var welcome = container.querySelector('.welcome-message');
    if (welcome) welcome.style.display = 'none';

    var colors = {
        success: 'background:#d4edda;border:1px solid #c3e6cb;color:#155724;',
        error: 'background:#f8d7da;border:1px solid #f5c6cb;color:#721c24;',
        info: 'background:#d1ecf1;border:1px solid #bee5eb;color:#0c5460;',
        warning: 'background:#fff3cd;border:1px solid #ffc107;color:#856404;'
    };

    var div = document.createElement('div');
    div.className = 'message assistant';
    div.innerHTML = '<div class="message-content" style="' + (colors[type] || colors.info) + '">' + text + '</div>';
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function loadSettings() {
    var theme = localStorage.getItem('pensador_theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);

    var user = JSON.parse(localStorage.getItem('pensador_user') || 'null');
    if (user) {
        updateUserUI(user);
        enableApp(user);

        var mode = localStorage.getItem('pensador_mode') || 'normal';
        if (mode === 'fallback' && user.isCreator && localStorage.getItem('fallback_authenticated')) {
            enableFallbackMode();
        } else {
            activateNormalMode();
        }
    }
}

// Expor funções globalmente
window.showTopicContent = showTopicContent;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.switchTab = switchTab;