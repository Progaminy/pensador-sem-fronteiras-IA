// ===== GERENCIADOR DE CONVERSAS =====
class ConversationManager {
    constructor() {
        this.conversations = [];
        this.currentConversationId = null;
        this.init();
    }
    
    init() {
        this.loadConversations();
        this.setupUI();
    }
    
    loadConversations() {
        const saved = localStorage.getItem('pensador_conversations');
        this.conversations = saved ? JSON.parse(saved) : [];
    }
    
    saveConversations() {
        localStorage.setItem('pensador_conversations', JSON.stringify(this.conversations));
        this.updateConversationList();
    }
    
    createConversation(title = 'Nova Conversa') {
        const conversation = {
            id: Date.now(),
            title: title,
            messages: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        this.conversations.unshift(conversation);
        this.currentConversationId = conversation.id;
        this.saveConversations();
        
        return conversation;
    }
    
    saveCurrentConversation(messages) {
        if (!this.currentConversationId) {
            this.createConversation();
        }
        
        const conversation = this.conversations.find(c => c.id === this.currentConversationId);
        if (conversation) {
            conversation.messages = messages;
            conversation.updatedAt = new Date().toISOString();
            
            // Atualizar título baseado na primeira mensagem
            if (messages.length > 0 && conversation.title === 'Nova Conversa') {
                const firstMsg = messages[0].content.substring(0, 50);
                conversation.title = firstMsg + (firstMsg.length >= 50 ? '...' : '');
            }
            
            this.saveConversations();
        }
    }
    
    loadConversation(id) {
        const conversation = this.conversations.find(c => c.id === id);
        if (conversation) {
            this.currentConversationId = id;
            
            // Limpar chat atual
            chat.clearChat();
            
            // Carregar mensagens
            conversation.messages.forEach(msg => {
                chat.addMessage(msg.type, msg.content);
            });
            
            return conversation;
        }
        return null;
    }
    
    deleteConversation(id) {
        if (confirm('Tem certeza que deseja apagar esta conversa?')) {
            this.conversations = this.conversations.filter(c => c.id !== id);
            
            if (this.currentConversationId === id) {
                this.currentConversationId = null;
                chat.clearChat();
            }
            
            this.saveConversations();
        }
    }
    
    exportConversation(id) {
        const conversation = this.conversations.find(c => c.id === id);
        if (!conversation) return;
        
        let exportText = `🧠 Pensador Sem Fronteira - Conversa\n`;
        exportText += `📅 Data: ${new Date(conversation.createdAt).toLocaleString()}\n`;
        exportText += `📝 Título: ${conversation.title}\n`;
        exportText += '='.repeat(50) + '\n\n';
        
        conversation.messages.forEach((msg, index) => {
            const sender = msg.type === 'user' ? '👤 Usuário' : '🤖 Pensador';
            exportText += `${sender}:\n${msg.content}\n\n`;
            exportText += '-'.repeat(30) + '\n\n';
        });
        
        const blob = new Blob([exportText], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `conversa-${conversation.id}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }
    
    setupUI() {
        this.updateConversationList();
        
        // Botão Nova Conversa
        const newConvBtn = document.getElementById('newConversationBtn');
        if (newConvBtn) {
            newConvBtn.addEventListener('click', () => {
                this.currentConversationId = null;
                chat.clearChat();
                document.querySelectorAll('.conv-item').forEach(item => {
                    item.classList.remove('active');
                });
            });
        }
    }
    
    updateConversationList() {
        const convList = document.getElementById('conversationList');
        if (!convList) return;
        
        convList.innerHTML = '';
        
        this.conversations.slice(0, 10).forEach(conv => {
            const item = document.createElement('div');
            item.className = 'conv-item';
            if (conv.id === this.currentConversationId) {
                item.classList.add('active');
            }
            
            item.innerHTML = `
                <div class="conv-info">
                    <div class="conv-title">${conv.title}</div>
                    <div class="conv-date">${new Date(conv.updatedAt).toLocaleDateString()}</div>
                </div>
                <div class="conv-actions">
                    <button class="conv-btn export" title="Exportar" data-action="export" data-id="${conv.id}">📥</button>
                    <button class="conv-btn delete" title="Apagar" data-action="delete" data-id="${conv.id}">🗑️</button>
                </div>
            `;
            
            item.addEventListener('click', (e) => {
                if (!e.target.closest('.conv-btn')) {
                    this.loadConversation(conv.id);
                    document.querySelectorAll('.conv-item').forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                }
            });
            
            // Botões de ação
            item.querySelector('.export').addEventListener('click', (e) => {
                e.stopPropagation();
                this.exportConversation(conv.id);
            });
            
            item.querySelector('.delete').addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteConversation(conv.id);
            });
            
            convList.appendChild(item);
        });
    }
}

const conversationManager = new ConversationManager();