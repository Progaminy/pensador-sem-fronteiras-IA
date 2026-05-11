// Base de Conhecimento do Pensador Sem Fronteira
// Você pode adicionar, remover ou reorganizar o conteúdo aqui

const knowledgeBase = {
    html: {
        title: "🔧 HTML - HyperText Markup Language",
        topics: {
            "tags-html": {
                title: "Tags HTML Básicas",
                content: `
                    <h3>Principais Tags HTML</h3>
                    <p>HTML é a espinha dorsal da web. Vamos conhecer as tags essenciais:</p>
                    
                    <div class="code-block">
                        <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;Minha Página&lt;/title&gt;
    &lt;meta charset="UTF-8"&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Título Principal&lt;/h1&gt;
    &lt;h2&gt;Subtítulo&lt;/h2&gt;
    &lt;p&gt;Parágrafo de texto&lt;/p&gt;
    &lt;a href="url"&gt;Link&lt;/a&gt;
    &lt;img src="imagem.jpg" alt="descrição"&gt;
    &lt;ul&gt;
        &lt;li&gt;Lista não ordenada&lt;/li&gt;
    &lt;/ul&gt;
    &lt;ol&gt;
        &lt;li&gt;Lista ordenada&lt;/li&gt;
    &lt;/ol&gt;
    &lt;div&gt;Container divisória&lt;/div&gt;
    &lt;span&gt;Container inline&lt;/span&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                        <div class="code-actions">
                            <button class="copy-button" onclick="copyCode(this)">📋 Copiar</button>
                            <button class="share-button" onclick="shareCode('whatsapp', this)">💬 WhatsApp</button>
                            <button class="share-button" onclick="shareCode('sms', this)">📱 SMS</button>
                            <button class="share-button" onclick="shareCode('telegram', this)">📨 Telegram</button>
                        </div>
                    </div>
                    
                    <h4>📌 Dicas importantes:</h4>
                    <ul>
                        <li>Sempre feche as tags</li>
                        <li>Use alt em imagens para acessibilidade</li>
                        <li>Mantenha o código indentado</li>
                    </ul>
                `
            },
            "tags-semanticas": {
                title: "Tags Semânticas HTML5",
                content: `
                    <h3>HTML Semântico - Significado ao Conteúdo</h3>
                    <p>Tags semânticas dão significado ao conteúdo, melhorando SEO e acessibilidade:</p>
                    
                    <div class="code-block">
                        <pre><code>&lt;header&gt;
    &lt;nav&gt;
        &lt;ul&gt;
            &lt;li&gt;&lt;a href="#"&gt;Home&lt;/a&gt;&lt;/li&gt;
            &lt;li&gt;&lt;a href="#"&gt;Sobre&lt;/a&gt;&lt;/li&gt;
        &lt;/ul&gt;
    &lt;/nav&gt;
&lt;/header&gt;

&lt;main&gt;
    &lt;article&gt;
        &lt;h1&gt;Artigo Principal&lt;/h1&gt;
        &lt;section&gt;
            &lt;h2&gt;Seção do Artigo&lt;/h2&gt;
            &lt;p&gt;Conteúdo relevante...&lt;/p&gt;
        &lt;/section&gt;
    &lt;/article&gt;
    
    &lt;aside&gt;
        &lt;h3&gt;Conteúdo Relacionado&lt;/h3&gt;
    &lt;/aside&gt;
&lt;/main&gt;

&lt;footer&gt;
    &lt;p&gt;© 2024 Todos direitos reservados&lt;/p&gt;
&lt;/footer&gt;</code></pre>
                        <div class="code-actions">
                            <button class="copy-button" onclick="copyCode(this)">📋 Copiar</button>
                            <button class="share-button" onclick="shareCode('whatsapp', this)">💬 WhatsApp</button>
                            <button class="share-button" onclick="shareCode('telegram', this)">📨 Telegram</button>
                        </div>
                    </div>
                    
                    <p>🏗️ <strong>Benefícios:</strong> Melhor estrutura, SEO otimizado, código mais limpo</p>
                `
            },
            "box-model": {
                title: "Box Model (Modelo de Caixa)",
                content: `
                    <h3>📦 Box Model CSS</h3>
                    <p>Todo elemento HTML é uma caixa retangular composta por:</p>
                    
                    <div class="code-block">
                        <pre><code>/* Estrutura do Box Model */
.elemento {
    /* Conteúdo */
    width: 300px;
    height: 200px;
    
    /* Preenchimento interno */
    padding: 20px;
    
    /* Borda */
    border: 2px solid #333;
    
    /* Margem externa */
    margin: 30px;
    
    /* Box sizing moderno */
    box-sizing: border-box;
}

/* Visualização prática */
.box-model-demo {
    width: 200px;
    padding: 25px;
    border: 5px solid #ff6b6b;
    margin: 15px;
    background: #f0f0f0;
}</code></pre>
                        <div class="code-actions">
                            <button class="copy-button" onclick="copyCode(this)">📋 Copiar</button>
                            <button class="share-button" onclick="shareCode('whatsapp', this)">💬 WhatsApp</button>
                            <button class="share-button" onclick="shareCode('sms', this)">📱 SMS</button>
                        </div>
                    </div>
                    
                    <h4>📏 Ordem do Box Model:</h4>
                    <ol>
                        <li><strong>Content</strong> - O conteúdo real</li>
                        <li><strong>Padding</strong> - Espaçamento interno</li>
                        <li><strong>Border</strong> - Borda do elemento</li>
                        <li><strong>Margin</strong> - Espaçamento externo</li>
                    </ol>
                `
            }
        }
    },
    css: {
        title: "📚 CSS - Cascading Style Sheets",
        topics: {
            "flexbox": {
                title: "Flexbox Layout",
                content: `
                    <h3>🎯 Flexbox - Layout Moderno</h3>
                    <div class="code-block">
                        <pre><code>.container {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.item {
    flex: 1;
    min-width: 200px;
    padding: 20px;
}</code></pre>
                        <div class="code-actions">
                            <button class="copy-button" onclick="copyCode(this)">📋 Copiar</button>
                            <button class="share-button" onclick="shareCode('whatsapp', this)">💬 WhatsApp</button>
                        </div>
                    </div>
                `
            },
            "grid": {
                title: "CSS Grid",
                content: `
                    <h3>📊 Grid Layout</h3>
                    <div class="code-block">
                        <pre><code>.grid-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}</code></pre>
                    </div>
                `
            }
        }
    },
    javascript: {
        title: "🤔 JavaScript - Linguagem da Web",
        topics: {
            "fundamentos": {
                title: "Fundamentos JavaScript",
                content: `
                    <h3>⚡ Variáveis e Funções</h3>
                    <div class="code-block">
                        <pre><code>// Variáveis modernas
const nome = "Pensador";
let contador = 0;

// Arrow Function
const saudacao = (nome) => {
    return \`Olá \${nome}! 🚀\`;
};

// Template Literals
console.log(\`Bem-vindo ao \${nome} Sem Fronteira\`);</code></pre>
                    </div>
                `
            },
            "arrays": {
                title: "Arrays e Métodos",
                content: `
                    <h3>📚 Manipulação de Arrays</h3>
                    <div class="code-block">
                        <pre><code>const numeros = [1, 2, 3, 4, 5];

// Map, Filter, Reduce
const dobrados = numeros.map(n => n * 2);
const pares = numeros.filter(n => n % 2 === 0);
const soma = numeros.reduce((acc, n) => acc + n, 0);</code></pre>
                    </div>
                `
            }
        }
    },
    outros: {
        title: "💬 Outros Tópicos",
        topics: {
            "acessibilidade": {
                title: "Acessibilidade Web",
                content: `
                    <h3>♿ Web para Todos</h3>
                    <p>Práticas essenciais de acessibilidade:</p>
                    <ul>
                        <li>Use ARIA labels</li>
                        <li>Contraste adequado</li>
                        <li>Navegação por teclado</li>
                    </ul>
                `
            },
            "performance": {
                title: "Performance Web",
                content: `
                    <h3>⚡ Otimização de Performance</h3>
                    <p>Dicas para sites mais rápidos:</p>
                    <ul>
                        <li>Minificar CSS/JS</li>
                        <li>Lazy loading de imagens</li>
                        <li>Cache eficiente</li>
                    </ul>
                `
            }
        }
    }
};

// Função para adicionar novo conhecimento
function addKnowledge(category, topicId, topicData) {
    if (!knowledgeBase[category]) {
        knowledgeBase[category] = {
            title: category,
            topics: {}
        };
    }
    knowledgeBase[category].topics[topicId] = topicData;
}