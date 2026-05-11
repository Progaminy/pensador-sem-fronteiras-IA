// ===== SISTEMA DE AUTENTICAÇÃO =====
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.isLoggedIn = false;
        this.isCreator = false;
        this.init();
    }
    
    init() {
        this.checkLoginStatus();
        this.setupLoginForm();
    }
    
    checkLoginStatus() {
        const savedUser = localStorage.getItem('pensador_user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.isLoggedIn = true;
            this.isCreator = this.currentUser.isCreator || false;
            this.updateUIForLoggedUser();
            this.updateModeAccess();
        }
    }
    
    setupLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.login();
            });
        }
        
        // Botão de logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
        
        // Botão mostrar login
        const showLoginBtn = document.getElementById('showLoginBtn');
        if (showLoginBtn) {
            showLoginBtn.addEventListener('click', () => this.showLoginModal());
        }
        
        // Fechar modais
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
            });
        });
    }
    
    login() {
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        
        if (!username || !password) {
            this.showMessage('Por favor, preencha todos os campos!', 'error');
            return;
        }
        
        const users = JSON.parse(localStorage.getItem('pensador_users') || '[]');
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            // Login bem-sucedido
            this.currentUser = user;
            this.isLoggedIn = true;
            this.isCreator = user.isCreator || false;
            
            localStorage.setItem('pensador_user', JSON.stringify(user));
            
            this.hideLoginModal();
            this.updateUIForLoggedUser();
            this.updateModeAccess();
            this.showMessage(`✅ Bem-vindo de volta, ${username}!`, 'success');
        } else {
            this.showMessage('❌ Usuário ou senha incorretos!', 'error');
        }
    }
    
    register() {
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        const creatorCode = document.getElementById('creatorCode')?.value.trim();
        
        if (!username || !password) {
            this.showMessage('Por favor, preencha todos os campos!', 'error');
            return;
        }
        
        if (username.length < 3) {
            this.showMessage('Nome de usuário deve ter pelo menos 3 caracteres!', 'error');
            return;
        }
        
        if (password.length < 6) {
            this.showMessage('Senha deve ter pelo menos 6 caracteres!', 'error');
            return;
        }
        
        const users = JSON.parse(localStorage.getItem('pensador_users') || '[]');
        
        if (users.find(u => u.username === username)) {
            this.showMessage('❌ Usuário já existe! Escolha outro nome.', 'error');
            return;
        }
        
        // Verificar se é o criador (código secreto)
        const CREATOR_SECRET_CODE = 'PENSADOR2024'; // Código do criador
        const isCreator = (creatorCode === CREATOR_SECRET_CODE);
        
        const newUser = {
            id: Date.now(),
            username: username,
            password: password,
            isCreator: isCreator,
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('pensador_users', JSON.stringify(users));
        
        this.currentUser = newUser;
        this.isLoggedIn = true;
        this.isCreator = isCreator;
        localStorage.setItem('pensador_user', JSON.stringify(newUser));
        
        this.hideLoginModal();
        this.updateUIForLoggedUser();
        this.updateModeAccess();
        
        if (isCreator) {
            this.showMessage('👑 Conta criada com privilégios de Criador! Acesso total liberado.', 'success');
        } else {
            this.showMessage('✅ Conta criada com sucesso! Bem-vindo ao Pensador Sem Fronteira!', 'success');
        }
    }
    
    logout() {
        if (confirm('Tem certeza que deseja sair?')) {
            this.currentUser = null;
            this.isLoggedIn = false;
            this.isCreator = false;
            localStorage.removeItem('pensador_user');
            localStorage.removeItem('fallback_authenticated');
            
            this.updateUIForLoggedOut();
            this.updateModeAccess();
            
            // Resetar para modo normal
            chat.setMode('normal');
            document.querySelectorAll('.mode-option').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.mode === 'normal') btn.classList.add('active');
            });
            
            chat.clearChat();
            this.showMessage('👋 Até logo! Volte sempre!', 'info');
        }
    }
    
    showLoginModal() {
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.style.display = 'flex';
            document.getElementById('loginUsername').focus();
        }
    }
    
    hideLoginModal() {
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.style.display = 'none';
            // Limpar campos
            document.getElementById('loginUsername').value = '';
            document.getElementById('loginPassword').value = '';
            const creatorCode = document.getElementById('creatorCode');
            if (creatorCode) creatorCode.value = '';
        }
    }
    
    updateModeAccess() {
        const fallbackOptions = document.querySelectorAll('[data-mode="fallback"]');
        const knowledgeMenu = document.querySelector('.knowledge-menu');
        
        if (this.isCreator) {
            // Criador tem acesso total
            fallbackOptions.forEach(opt => {
                opt.style.opacity = '1';
                opt.style.pointerEvents = 'auto';
                opt.title = '';
            });
            
            if (knowledgeMenu) {
                knowledgeMenu.style.display = 'block';
            }
        } else if (this.isLoggedIn) {
            // Usuário normal - sem acesso ao fallback
            fallbackOptions.forEach(opt => {
                opt.style.opacity = '0.5';
                opt.style.pointerEvents = 'none';
                opt.title = 'Acesso restrito ao criador';
            });
            
            if (knowledgeMenu) {
                knowledgeMenu.style.display = 'none';
            }
        } else {
            // Não logado - sem acesso ao fallback
            fallbackOptions.forEach(opt => {
                opt.style.opacity = '0.5';
                opt.style.pointerEvents = 'none';
                opt.title = 'Faça login primeiro';
            });
            
            if (knowledgeMenu) {
                knowledgeMenu.style.display = 'none';
            }
        }
    }
    
    updateUIForLoggedUser() {
        const userInfo = document.getElementById('userInfo');
        const loginBtn = document.getElementById('showLoginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const usernameDisplay = document.getElementById('usernameDisplay');
        const userBadge = document.getElementById('userBadge');
        
        if (userInfo) userInfo.style.display = 'flex';
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'block';
        
        if (usernameDisplay && this.currentUser) {
            usernameDisplay.textContent = this.currentUser.username;
        }
        
        if (userBadge) {
            if (this.isCreator) {
                userBadge.textContent = '👑 Criador';
                userBadge.style.background = 'linear-gradient(135deg, #f39c12, #e74c3c)';
            } else {
                userBadge.textContent = '👤 Usuário';
                userBadge.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            }
        }
    }
    
    updateUIForLoggedOut() {
        const userInfo = document.getElementById('userInfo');
        const loginBtn = document.getElementById('showLoginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        
        if (userInfo) userInfo.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'block';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
    
    showMessage(text, type) {
        const messagesContainer = document.getElementById('messagesContainer');
        const welcomeMsg = document.querySelector('.welcome-message');
        if (welcomeMsg) welcomeMsg.style.display = 'none';
        
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message assistant';
        
        const colors = {
            success: 'background: #d4edda; border: 1px solid #c3e6cb; color: #155724;',
            error: 'background: #f8d7da; border: 1px solid #f5c6cb; color: #721c24;',
            info: 'background: #d1ecf1; border: 1px solid #bee5eb; color: #0c5460;',
            warning: 'background: #fff3cd; border: 1px solid #ffc107; color: #856404;'
        };
        
        msgDiv.innerHTML = `
            <div class="message-content" style="${colors[type] || colors.info}">
                ${text}
            </div>
        `;
        
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

const auth = new AuthSystem();