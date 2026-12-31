const express = require("express");
const cors = require("cors");
const { Client, GatewayIntentBits } = require("discord.js");

const app = express();
const PORT = process.env.PORT || 3000;
const SITE_ORIGIN = "https://oxaamsupplyhq.github.io";

app.use(cors({ origin: SITE_ORIGIN }));
app.get("/api/health", (_req, res) => res.json({ ok: true, service: "oxaam-discord-bot" }));

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
let ready = false;

client.once("ready", () => {
  ready = true;
  console.log(`Discord bot ready as ${client.user.tag}`);
});

app.get("/api/status", (_req, res) => {
  res.json({
    online: ready && client.isReady(),
    bot: client.user ? { username: client.user.username, id: client.user.id } : null,
    guildCount: client.guilds.cache.size
  });
});

app.listen(PORT, () => console.log(`Oxaam bot service listening on ${PORT}`));

if (!process.env.DISCORD_BOT_TOKEN) {
  console.error("Missing DISCORD_BOT_TOKEN environment variable.");
  process.exit(1);
}

client.login(process.env.DISCORD_BOT_TOKEN).catch((error) => {
  console.error("Discord bot login failed:", error.message);
  process.exit(1);
});

process.on("SIGTERM", () => {
  client.destroy();
  process.exit(0);
});
