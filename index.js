const mineflayer = require('mineflayer');
const express = require('express');

// Render server ko active rakhne ke liye chota web server
const app = express();
app.get('/', (req, res) => res.send('Bot is Alive!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'boatmc.pixelforge.gg', // Yahan apna Minecraft IP dalo
    port: 26068,            // Port dalo (agar default 25565 hai toh wahi rehne do)
    username: 'AFK' // Bot ka in-game naam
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
