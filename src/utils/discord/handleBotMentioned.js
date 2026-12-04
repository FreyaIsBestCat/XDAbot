const { Message, MessageFlags } = require('discord.js');
const runModel = require('../python/pythonBridge.js');
const { blacklist } = require('../../../config/config.json')
const { getAIConversationHistory, saveMessageSafely } = require('../../services/messagesService.js')
const { MESSAGE_REPLY_MODES, getMessageReplyMode, isMessageReplyDisabled } = require('../../state/messageReplyToggle.js');

let invokedTime = 0;

async function isReplyToBot(message) {
    if (!message.reference?.messageId) {
        return false;
    }

    const repliedMessage = message.channel.messages.cache.get(message.reference.messageId)
        ?? await message.channel.messages.fetch(message.reference.messageId).catch(() => null);

    return repliedMessage?.author?.id === message.client.user.id;
}

async function shouldHandleMessageReply(message) {
    if (message.author.bot) {
        return false;
    }

    const mode = getMessageReplyMode();
    const startsWithBotMention = message.content.startsWith(`<@${message.client.user.id}>`)
        || message.content.startsWith(`<@!${message.client.user.id}>`);

    if (mode === MESSAGE_REPLY_MODES.LEGACY) {
        return startsWithBotMention;
    }

    return message.mentions.has(message.client.user) || await isReplyToBot(message);
}

/** @param {Message} message */
module.exports = async function (message) {
    if (await shouldHandleMessageReply(message)) {
        if (isMessageReplyDisabled()) {
            await message.reply("Please ask Freya to toggle me back on~");
            return;
        }

        if (blacklist.includes(message.member.id)) {
            return;
        }
        saveMessageSafely(message);
        const history = getAIConversationHistory(message)
        console.log(history);
        const formattedHistoryPrompt = history.map(m =>({
            role: m.author_id === message.client.user.id ? 'assistant': 'user',
            content: m.content

        }))
        if (!history.some(m => m.id === message.id)) {
            formattedHistoryPrompt.push({
                role: 'user',
                content: message.content,
            });
        }
        console.log(formattedHistoryPrompt);
        let currentTime = new Date().getTime();
        if (currentTime - invokedTime <  30 * 1000) {
            message.reply("I am recovering..");
            return;
        }
        invokedTime = currentTime;
        await message.channel.sendTyping();
        const typingLoop = setInterval(() => {
            message.channel.sendTyping().catch(console.error);
        }, 8000);
        try {
            const generatedResponse = await runModel({messages: formattedHistoryPrompt}, 'messageReply.py');
            const chunks = generatedResponse.match(/.{1,2000}/gs);

            for (let i = 0; i < chunks.length; i++) {
                if (i === 0) {
                    await message.reply(chunks[i]);
                } else {
                    await message.channel.send(chunks[i]);
                }
            }

            clearInterval(typingLoop) 
        }
        catch (ex) {
            console.log("Response failed: ", ex)
            await message.reply("Sorry, I failed ;_;")
            clearInterval(typingLoop)
        }
    }
}
