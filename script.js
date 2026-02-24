let step = 0;
let answers = {
  titulo: "",
  senioridade: "",
  stack: "",
  softskills: ""
};

let waitingConfirmation = false;
let finished = false;

const questions = [
  "Olá! Vou fazer perguntas sobre a vaga que você está estruturando.\n\nQual é o título da vaga e qual o propósito principal desse cargo?",
  "Qual a senioridade esperada e por quê?",
  "Quais tecnologias, frameworks e práticas são essenciais?",
  "Quais comportamentos ou atitudes são mais valorizados?"
];

function addMessage(text, type) {
  const chat = document.getElementById("chat");
  const div = document.createElement("div");
  div.className = "msg " + type;
  div.innerText = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById("input");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  if (finished) {
    addMessage("A entrevista já foi finalizada. Atualize a página para começar novamente.", "bot");
    return;
  }

  if (waitingConfirmation) {
    if (text.toUpperCase() === "SIM") {
      generateSummary();
      finished = true;
      waitingConfirmation = false;
      return;
    } else {
      addMessage("Por favor responda apenas com SIM para gerar o resumo.", "bot");
      return;
    }
  }

  if (step === 0) answers.titulo = text;
  if (step === 1) answers.senioridade = text;
  if (step === 2) answers.stack = text;
  if (step === 3) answers.softskills = text;

  step++;

  if (step < questions.length) {
    addMessage(questions[step], "bot");
  } else {
    waitingConfirmation = true;
    addMessage("Cobrimos os 4 temas. Você confirma que posso gerar o resumo analítico agora? Responda com SIM.", "bot");
  }
}

function generateSummary() {
  let resumo =
`RESUMO ANALÍTICO

1) Título e propósito
${answers.titulo}

2) Senioridade
${answers.senioridade}

3) Stack técnica
${answers.stack}

4) Soft skills
${answers.softskills}

Análise:
- Verifique se a senioridade está coerente com a complexidade da stack.
- Avalie se as soft skills sustentam o nível de autonomia esperado.
- Confirme se o propósito do cargo está alinhado com as tecnologias exigidas.
`;

  addMessage(resumo, "bot");
}

window.onload = function() {
  addMessage("Você é um entrevistador técnico especializado em vagas de tecnologia.", "bot");
  addMessage("IMPORTANTE: Farei apenas 1 pergunta por vez e aguardarei sua resposta antes de continuar.", "bot");
  addMessage(questions[0], "bot");
};