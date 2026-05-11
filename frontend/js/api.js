// API Communication Module

class PensadorAPI {
    constructor() {
        this.baseURL = window.location.origin;
        this.fallbackToken = null;
    }

    async queryGemini(prompt) {
        try {
            const response = await fetch(`${this.baseURL}/api/gemini`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt })
            });
            
            return await response.json();
        } catch (error) {
            return {
                error: 'Pensador IA normal não Disponível',
                mode: 'fallback_required'
            };
        }
    }

    async authenticateFallback(username, code) {
        try {
            const response = await fetch(`${this.baseURL}/api/fallback`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, code })
            });
            
            if (response.ok) {
                this.fallbackToken = btoa(`${username}:${code}`);
                return true;
            }
            return false;
        } catch (error) {
            return false;
        }
    }
}

// Instância global
const api = new PensadorAPI();