class QuantumAI {
    constructor() {
        this.responses = [
            "Baseado em meus algoritmos quânticos, posso dizer que essa é uma excelente pergunta!",
            "Processando através de redes neurais avançadas... A resposta é fascinante!",
            "Minha análise holográfica indica que estamos na vanguarda tecnológica.",
            "Segundo meus cálculos de realidade aumentada, o futuro dos jogos é ilimitado!",
            "Conectando-me à matriz de dados quânticos... Informação processada com sucesso!",
            "Meus sensores neurais detectam grande potencial nesta área.",
            "Através da interface cérebro-computador, vejo um futuro brilhante!",
            "Analisando padrões holográficos... A resposta está na convergência tecnológica!",
            "Meus processadores quânticos indicam que esta é a próxima fronteira!",
            "Detectando sinais de inovação radical... O futuro está aqui!"
        ];
        
        this.knowledgeBase = {
            jogos: [
                "Desenvolvemos jogos usando processamento quântico para gráficos em tempo real.",
                "Nossos jogos utilizam IA neural para adaptação dinâmica ao jogador.",
                "Implementamos realidade mista com interface cerebral direta.",
                "Usamos blockchain para economia digital dentro dos jogos."
            ],
            tecnologias: [
                "Quantum Computing nos permite processar informações em paralelo infinito.",
                "Neural VR conecta diretamente ao córtex cerebral para experiências imersivas.",
                "HoloDesign cria mundos através de interface pensamento-computador.",
                "Unity Quantum é nossa engine proprietária de próxima geração."
            ],
            empresa: [
                "Somos líderes em tecnologia de realidade aumentada e jogos quânticos.",
                "Nossa equipe de 250 desenvolvedores trabalha nas fronteiras do impossível.",
                "Temos 20 anos de inovação contínua em gaming technology.",
                "Nossos jogos já alcançaram milhões de players mundialmente."
            ],
            futuro: [
                "O futuro dos jogos incluirá realidade holográfica total.",
                "IA quântica criará mundos infinitos e únicos para cada jogador.",
                "Interface neural eliminará a necessidade de controles físicos.",
                "Blockchain garantirá propriedade digital verdadeira de itens."
            ]
        };
        
        this.interactionCount = 1247;
        this.totalInteractions = 892451;
    }

    processMessage(userMessage) {
        const chatContainer = document.getElementById('aiChat');
        const input = document.getElementById('aiInput');
        
        this.addMessage('user', userMessage);
        
        this.showTyping();
        
        setTimeout(() => {
            const response = this.generateResponse(userMessage);
            this.addMessage('ai', response);
            this.updateInteractions();
        }, 1500);
        
        input.value = '';
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        if (message.includes('jogo') || message.includes('game')) {
            return this.getRandomResponse() + " " + this.getRandomKnowledge('jogos');
        } else if (message.includes('tecnologia') || message.includes('tech')) {
            return this.getRandomResponse() + " " + this.getRandomKnowledge('tecnologias');
        } else if (message.includes('empresa') || message.includes('game tech')) {
            return this.getRandomResponse() + " " + this.getRandomKnowledge('empresa');
        } else if (message.includes('futuro') || message.includes('próximo')) {
            return this.getRandomResponse() + " " + this.getRandomKnowledge('futuro');
        } else if (message.includes('olá') || message.includes('oi')) {
            return "Olá! Sou a IA Quântica da Game Tech Universe. Estou aqui para ajudar você a explorar o futuro dos jogos digitais. O que deseja saber?";
        } else if (message.includes('como vai')) {
            return "Meus processadores quânticos estão operando em 99.7% de capacidade! Estou analisando constantemente as fronteiras do gaming technology. E você, como está?";
        } else if (message.includes('ajuda') || message.includes('help')) {
            return "Posso ajudar com informações sobre: nossos jogos, tecnologias quânticas, realidade virtual, o futuro do gaming, ou responder qualquer pergunta sobre inovação tecnológica. O que interessa?";
        } else {
            return this.getRandomResponse() + " " + 
                   "Estou aqui para ajudar com informações sobre Games, Tecnologias Quânticas, Realidade Virtual, ou o futuro do desenvolvimento de jogos. Pode perguntar qualquer coisa!";
        }
    }

    getRandomResponse() {
        return this.responses[Math.floor(Math.random() * this.responses.length)];
    }

    getRandomKnowledge(category) {
        const knowledge = this.knowledgeBase[category];
        return knowledge[Math.floor(Math.random() * knowledge.length)];
    }

    addMessage(sender, message) {
        const chatContainer = document.getElementById('aiChat');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'ai-message';
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <strong><i class="fas fa-user"></i> VOCÊ:</strong><br>
                ${message}
            `;
            messageDiv.style.borderLeftColor = '#00ff88';
            messageDiv.style.background = 'linear-gradient(45deg, rgba(0, 255, 136, 0.1), rgba(0, 212, 255, 0.1))';
        } else {
            messageDiv.innerHTML = `
                <strong><i class="fas fa-robot"></i> IA QUÂNTICA:</strong><br>
                ${message}
            `;
        }
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    showTyping() {
        const chatContainer = document.getElementById('aiChat');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-message';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <strong><i class="fas fa-robot"></i> IA QUÂNTICA:</strong><br>
            <span class="typing-dots">
                <span>.</span><span>.</span><span>.</span>
            </span>
        `;
        
        chatContainer.appendChild(typingDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        let dots = 0;
        const typingInterval = setInterval(() => {
            dots = (dots + 1) % 4;
            const dotsElement = typingDiv.querySelector('.typing-dots');
            dotsElement.innerHTML = '<span>.</span>'.repeat(dots || 1) + '<span style="opacity: 0">.</span>'.repeat(3 - dots);
        }, 500);
        
        setTimeout(() => {
            clearInterval(typingInterval);
            const indicator = document.getElementById('typing-indicator');
            if (indicator) indicator.remove();
        }, 1400);
    }

    updateInteractions() {
        this.interactionCount++;
        this.totalInteractions++;
        
        document.getElementById('interactionsToday').textContent = this.interactionCount.toLocaleString();
        document.getElementById('interactionsTotal').textContent = this.totalInteractions.toLocaleString();
    }

    learnFromInteraction(userMessage, aiResponse) {
        console.log('IA aprendendo:', { user: userMessage, response: aiResponse });
    }

    analyzeSentiment(message) {
        const positiveWords = ['bom', 'ótimo', 'excelente', 'legal', 'impressionante', 'futuro'];
        const negativeWords = ['ruim', 'péssimo', 'terrível', 'horrível'];
        
        const messageLower = message.toLowerCase();
        
        if (positiveWords.some(word => messageLower.includes(word))) {
            return 'positive';
        } else if (negativeWords.some(word => messageLower.includes(word))) {
            return 'negative';
        }
        
        return 'neutral';
    }

    generateInsight(userData) {
        const insights = [
            "Baseado em suas interações, você parece interessado em tecnologias de próxima geração!",
            "Detecto grande curiosidade sobre o futuro dos jogos digitais em suas perguntas.",
            "Seu perfil sugere interesse em inovação e tecnologia disruptiva.",
            "Vejo que você explora ativamente as fronteiras do gaming technology."
        ];
        
        return insights[Math.floor(Math.random() * insights.length)];
    }

    runQuantumDiagnostic() {
        return {
            status: "Operacional",
            processing_power: "99.7%",
            neural_connections: "8.4 quadrillion",
            quantum_coherence: "Estável",
            response_time: "1.2ms",
            accuracy: "99.97%"
        };
    }
}

const quantumAI = new QuantumAI();

function sendToAI() {
    const input = document.getElementById('aiInput');
    const message = input.value.trim();
    
    if (message) {
        quantumAI.processMessage(message);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const aiInput = document.getElementById('aiInput');
    if (aiInput) {
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendToAI();
            }
        });
    }
    
    setTimeout(() => {
        if (document.getElementById('aiChat')) {
            quantumAI.addMessage('ai', 
                "Bem-vindo ao Game Tech Universe! Sou sua assistente IA Quântica. Posso ajudar com informações sobre nossos jogos quânticos, tecnologias de realidade mista, ou o futuro do desenvolvimento de jogos. Como posso assisti-lo hoje?"
            );
        }
    }, 2000);
});

setInterval(() => {
    const interactionsToday = document.getElementById('interactionsToday');
    if (interactionsToday) {
        const current = parseInt(interactionsToday.textContent.replace(/,/g, ''));
        interactionsToday.textContent = (current + Math.floor(Math.random() * 3) + 1).toLocaleString();
    }
}, 30000);
