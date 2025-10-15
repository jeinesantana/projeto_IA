const chatForm = document.getElementById("chat-form");
const chatBox = document.getElementById("chat-box");

const baseInteracaoJess = [
    {
        intencao: "cumprimento", 
        palavrasChave: ["oi", "ou", "olá", "e aí", "eae", "fala aí", "opa", "bom dia", "boa tarde", "boa noite", "salve", "fala comigo", "yo", "ae" ],
        resposta: "Olá! Eu sou a Jess, sua assistente virtual e vou te ajudar a se organizar financeiramente. Me diz, qual sua maior dificuldade no mundo das finanças?"
    },
    {
        intencao: "cumprimento2",
        palavrasChave: ["tudo bem", "como vai", "tranquilo?", "de boa?", "beleza?", "tudo certo?", "tudo okay", "suave?", "na paz?", "sussa?"],
        resposta: "Ótima, e você como vai? No que posso ajudar?"
    },
    {
        intencao: "funcionalidade",
        palavrasChave: ["para que serve", "como funciona", "o que faz", "me explique"],
        resposta: "Eu sou a Jess, faço parte do IA Finance, temos o objetivo de ajudá-lo(a) com suas finanças. Aqui você terá uma visão ampla de cada gasto e dicas de como economizar."
    },
    {
        intencao: "registro de despesa",
        palavrasChave: ["registre", "adicione", "cadastre", "atribua"],
        resposta: "Despesa registrada com sucesso!!!"
    },
    {
        intencao: "registro de renda",
        palavrasChave: ["renda", "registre", "adicione", "cadastre", "atribua", "valor"],
        resposta: "Renda registrada com sucesso!!!"
    },
    {
        intencao: "dicasEconomia",
        palavrasChave: ["dicas", "economia", "como economizar", "me dê dicas", "guardar dinheiro", "gastos"],
        resposta: "Aqui vão algumas dicas: 1️⃣ Defina um orçamento mensal; 2️⃣ Corte gastos supérfluos; 3️⃣ Anote suas despesas; 4️⃣ Use a nossa ferramenta IA Finance; 5️⃣ Estabeleça uma reserva de emergência."
    }
];

// Função para encontrar a resposta da Jess
function getRespostaJess(mensagem) {
    mensagem = mensagem.toLowerCase();

    for (let item of baseInteracaoJess) {
        for (let palavra of item.palavrasChave) {
            if (mensagem.includes(palavra.toLowerCase())) {
                return item.resposta;
            }
        }
    }
    return "Desculpe, não entendi. Pode reformular sua pergunta?";
}

// Função para digitar letra por letra (efeito typewriter)
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = "";
    const interval = setInterval(() => {
        element.innerHTML += text.charAt(i);
        i++;
        if (i >= text.length) {
            clearInterval(interval);
            chatBox.scrollTop = chatBox.scrollHeight; // Scroll automático ao final
        }
    }, speed);
}

// Evento de envio do formulário
chatForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const input = document.getElementById("user-message");
    const mensagem = input.value;

    // Mensagem do usuário
    chatBox.innerHTML += `<p class="user-msg">Você: ${mensagem}</p>`;

    // Mostra "Jess está digitando..."
    const typingMsg = document.createElement("p");
    typingMsg.className = "bot-msg";
    typingMsg.innerText = "Jess está digitando...";
    chatBox.appendChild(typingMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Resposta com delay
    setTimeout(() => {
        typingMsg.remove();
        const resposta = getRespostaJess(mensagem);
        const botMsg = document.createElement("p");
        botMsg.className = "bot-msg";
        chatBox.appendChild(botMsg);

        typeWriter(botMsg, resposta, 35); // 50ms por letra
    }, 1000);

    // Limpa o input
    chatForm.reset();
});
