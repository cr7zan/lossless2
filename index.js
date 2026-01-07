const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const prefix = "!";

client.on("ready", () => {
  console.log("Bot ist online!");
});

client.on("messageCreate", message => {
  if (message.author.bot) return;
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === "paypal") {
    message.reply("Bitte schicke den ausgemachten Betrag an folgende PayPal E-Mail per Freunde & Familie, und gebe KEINE Notiz an! nat0xspam@gmail.com");
  }

  if (command === "hallo") {
    message.channel.send("Hallo 👋");
  }
});

client.login("process.env.TOKEN");
