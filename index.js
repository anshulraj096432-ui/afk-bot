const mineflayer = require('mineflayer');
const express = require('express');

// Web server for 24/7 uptime
const app = express();
app.get('/', (req, res) => res.send('Bot is Alive!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: '5.83.132.171',
    port: 26068,
    username: 'AFK1',
    version: '1.20.1'
  });

  bot.on('spawn', () => {
    console.log('Bot successfully server me join ho gaya hai!');
    bot.setControlState('sneak', true); 
  });

  bot.on('end', () => {
    console.log('Bot disconnect hua, 5 seconds me reconnect karega...');
    setTimeout(createBot, 5000);
  });

  bot.on('error', (err) => {
    console.log('Error:', err);
  });
}

createBot();
