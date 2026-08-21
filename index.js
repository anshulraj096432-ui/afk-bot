const mineflayer = require('mineflayer');
const express = require('express');

// Render server ko active rakhne ke liye chota web server
const app = express();
app.get('/', (req, res) => res.send('Bot is Alive!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: '5.83.132.171', // Yahan apna Minecraft IP dalo
    port: 26068,            // Port dalo (agar default 25565 hai toh wahi rehne do)
    username: 'AFK' // Bot ka in-game naam
    version: '1.21.11' // Apne server ka version yahan likho
  });

  bot.on('spawn', () => console.log('Bot server me join ho gaya!'));

  // Auto Reconnect Logic
  bot.on('end', () => {
    console.log('Bot disconnect hua, reconnecting...');
    setTimeout(createBot, 5000);
  });

  bot.on('error', err => console.log(err));
}

createBot();
