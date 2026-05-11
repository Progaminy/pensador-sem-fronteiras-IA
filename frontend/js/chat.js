// ===== GERENCIADOR DE CHAT (OPENROUTER) =====
class ChatManager {
    constructor() {
        this.messagesContainer = document.getElementById('messagesContainer');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.charCount = document.getElementById('charCount');
        
        this.messages = [];
        this.currentMode = 'normal';
        this.isProcessing = false;
        
        this.init();
    }
    
    init() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        this.userInput.addEventListener('input', () => {
            this.userInput.style.height = 'auto';
            this.userInput.style.height = Math.min(this.userInput.scrollHeight, 150) + 'px';
            
            const length = this.userInput.value.length;
            if (this.charCount) {
                this.charCount.textContent = length + '/500';
                this.charCount.style.color = length > 450 ? '#e74c3c' : '';
            }
        });
    }
    
    async sendMessage(text) {
        if (this.isProcessing) return;
        
        if (!text) {
            text = this.userInput.value.trim();
        }
        
        if (!text || text.length > 500) {
            if (text.length > 500) {
                alert('Mensagem muito longa! Máximo de 500 caracteres.');
            }
            return;
        }
        
        this.isProcessing = true;
        
        // Esconder welcome message
        const welcomeMsg = document.querySelector('.welcome-message');
        if (welcomeMsg) welcomeMsg.style.display = 'none';
        
        // Mostrar mensagem do utilizador
        this.addMessage('user', text);
        
        // Limpar input
        this.userInput.value = '';
        this.userInput.style.height = 'auto';
        if (this.charCount) this.charCount.textContent = '0/500';
        
        // Mostrar "a pensar..."
        this.showTyping();
        
        try {
            var response;
            
            if (this.currentMode === 'normal') {
                response = await this.queryAI(text);
            } else {
                response = this.queryFallback(text);
            }
            
            this.hideTyping();
            
            if (response) {
                this.addMessage('assistant', response);
            } else {
                this.addMessage('assistant', '❌ Não obtive resposta. Tenta novamente.');
            }
            
        } catch (error) {
            this.hideTyping();
            console.error('Erro:', error);
            this.addMessage('assistant', '❌ Erro ao processar. Tenta novamente.');
        }
        
        this.isProcessing = false;
    }
    
    async queryAI(prompt) {
        try {
            console.log('🔄 A enviar para API:', prompt);
            
            const response = await fetch('/api/gemini', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: prompt })
            });
            
            console.log('📊 Status:', response.status);
            
            const data = await response.json();
            console.log('📋 Resposta:', data);
            
            if (data.error) {
                console.log('⚠️ API em manutenção, usando fallback');
                return this.queryFallback(prompt);
            }
            
            if (data.response) {
                return data.response;
            }
            
            return this.queryFallback(prompt);
            
        } catch (error) {
            console.error('❌ Erro na API:', error);
            return this.queryFallback(prompt);
        }
    }
    
    queryFallback(prompt) {
        var lowerPrompt = prompt.toLowerCase();
        
        // Procurar na base de conhecimento
        if (typeof knowledgeBase !== 'undefined') {
            for (var category in knowledgeBase) {
                if (lowerPrompt.includes(category)) {
                    for (var topicId in knowledgeBase[category].topics) {
                        return knowledgeBase[category].topics[topicId].content;
                    }
                }
                
                for (var topicId in knowledgeBase[category].topics) {
                    var topic = knowledgeBase[category].topics[topicId];
                    if (lowerPrompt.includes(topic.title.toLowerCase())) {
                        return topic.content;
                    }
                }
            }
        }
        
        return '📚 **Base de Conhecimento Local**\n\nNão encontrei informações sobre "' + prompt + '".\n\n**Tópicos disponíveis:**\n• 🔧 HTML - Tags, Semântica, Box Model\n• 📚 CSS - Flexbox, Grid\n• 🤔 JavaScript - Fundamentos, Arrays\n• 💬 Outros - Acessibilidade, Performance';
    }
    
    addMessage(type, content) {
        var messageDiv = document.createElement('div');
        messageDiv.className = 'message ' + type;
        
        var contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        // Processar markdown simples
        var formattedContent = content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
        
        contentDiv.innerHTML = formattedContent;
        messageDiv.appendChild(contentDiv);
        
        var timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = new Date().toLocaleTimeString();
        messageDiv.appendChild(timeDiv);
        
        this.messagesContainer.appendChild(messageDiv);
        this.messagesContainer.scrollTo({
            top: this.messagesContainer.scrollHeight,
            behavior: 'smooth'
        });
        
        this.messages.push({
            type: type,
            content: content,
            timestamp: new Date().toISOString()
        });
    }
    
    showTyping() {
        var typingDiv = document.createElement('div');
        typingDiv.className = 'message assistant';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = '<div class="message-content"><div class="typing-animation"><span></span><span></span><span></span></div></div>';
        this.messagesContainer.appendChild(typingDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    hideTyping() {
        var indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    }
    
    setMode(mode) {
        this.currentMode = mode;
        var statusDot = document.querySelector('.status-dot');
        var statusText = document.getElementById('chatStatusText');
        
        if (mode === 'fallback') {
            if (statusDot) {
                statusDot.className = 'status-dot inactive';
                statusDot.style.background = '#ff073a';
            }
            if (statusText) statusText.textContent = 'Pensador Offline (Fallback)';
        } else {
            if (statusDot) {
                statusDot.className = 'status-dot active';
                statusDot.style.background = '#39ff14';
            }
            if (statusText) statusText.textContent = 'Pensador IA Online (DeepSeek)';
        }
    }
    
    clearChat() {
        this.messagesContainer.innerHTML = '';
        this.messages = [];
        
        var welcomeDiv = document.createElement('div');
        welcomeDiv.className = 'welcome-message';
        welcomeDiv.innerHTML = '<div class="welcome-icon">🧠</div><h2>Pensador Sem Fronteira</h2><p>Do zero ao Infinito: vamos aprender sobre:</p><div class="quick-actions"><button class="quick-btn" data-quick="html">🔧 HTML</button><button class="quick-btn" data-quick="css">📚 CSS</button><button class="quick-btn" data-quick="js">🤔 JavaScript</button></div>';
        this.messagesContainer.appendChild(welcomeDiv);
        
        var self = this;
        document.querySelectorAll('.quick-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var topic = this.dataset.quick;
                self.sendMessage('Me ensine sobre ' + topic.toUpperCase());
            });
        });
    }
}

// Inicializar chat globalmente
var chat = new ChatManager();