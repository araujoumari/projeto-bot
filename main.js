const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
// Create a new client instance
const client = new Client({
  authStrategy: new LocalAuth(),
});

client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
});
client.once("ready", () => {
  console.log("Zap ta fundado");
});


client.on("message_create", async (message) => {
  const msg = message.body.toLowerCase();

  if (msg === "oi") {
    client.sendMessage(
      message.from,
      `🐾 Olá! Bem-vindo ao Petshop Patástico! 🐶🐱
Como podemos te ajudar hoje?

Digite o número da opção desejada:
1️⃣ - Banho e Tosa
2️⃣ - Consultas Veterinárias
3️⃣ - Vacinação
4️⃣ - Agendar Serviço
5️⃣ - Falar com um atendente`
    );
  }

  if (msg === "1") {
    client.sendMessage(
      message.from,
      "💦 Oferecemos serviços de banho e tosa para cães e gatos! Digite: Agendar banho e tosa"
    );
  }

  if (msg === "2") {
    client.sendMessage(
      message.from,
      "👩‍⚕️ Nossos veterinários estão disponíveis de segunda a sábado. Digite: Agendar consulta"
    );
  }

  if (msg === "3") {
    client.sendMessage(
      message.from,
      "💉 Temos vacinas atualizadas para seu pet! Digite: Vacinas"
    );
  }

  if (msg === "4") {
    client.sendMessage(
      message.from,
      "📅 Para agendar, envie: Agendar + [Serviço] + [Nome do pet] + [Data/hora]\nEx: Agendar banho e tosa para Rex dia 10/10 às 15h"
    );
  }

  if (msg === "5") {
    client.sendMessage(
      message.from,
      "👤 Um atendente irá te responder em breve! Por favor, aguarde. ⏳"
    );
  }
});

// Start your client
client.initialize();
