const express = require('express');
const { Client, RichPresence } = require('discord.js-selfbot-v13');

const app = express();
app.get('/', (req, res) => res.send('RPC Online'));
app.listen(process.env.PORT || 3000);

const client = new Client({ checkUpdate: false });

client.on('ready', () => {
  console.log(`Ligado como ${client.user.tag}`);
  const rpc = new RichPresence(client)
    .setApplicationId('432980957394370572')
    .setType('PLAYING')
    .setName('Fortnite')
    .setDetails('Battle Royale - No Lobby')
    .setStartTimestamp(Date.now());

  client.user.setActivity(rpc);
});

client.login(process.env.TOKEN);
