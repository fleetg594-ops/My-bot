const mineflayer = require("mineflayer");
const settings = require("./settings.json");

function createBot() {
  const bot = mineflayer.createBot({
    host: settings.host,
    port: settings.port,
    username: settings.username,
    auth: settings.auth,
    version: settings.version
  });

  bot.once("spawn", () => {
    console.log("✅ AFK Bot joined the server!");

    setInterval(() => {
      bot.setControlState("jump", true);

      setTimeout(() => {
        bot.setControlState("jump", false);
      }, 500);

    }, 30000);
  });

  bot.on("end", () => {
    console.log("❌ Bot disconnected. Reconnecting...");
    setTimeout(createBot, 5000);
  });

  bot.on("error", (err) => {
    console.log("Error:", err.message);
  });
}

createBot();
