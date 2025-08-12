// index.js
const { Client, GatewayIntentBits } = require('discord.js');
const fetch = require('node-fetch');

// Load environment variables
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on('ready', () => {
    console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    // Ignore bot messages
    if (message.author.bot) return;

    // Only listen to one channel
    if (message.channelId === process.env.DISCORD_CHANNEL_ID) {
        await fetch(process.env.N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                author: message.author.username,
                content: message.content,
                timestamp: message.createdAt
            })
        });
        console.log(`📨 Sent message from ${message.author.username} to n8n`);
    }
});

client.login(process.env.DISCORD_TOKEN);
