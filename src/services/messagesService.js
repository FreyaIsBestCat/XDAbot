const { saveMessage, getAllMessagesContent, getAIDialogue } = require('../repository/messagesRepository')
const { saveGuildToDb } = require('./guildService')
const { saveUserToDb } = require('./userService')
const { getResetTime } = require('./configService')

function saveMessageSafely(message) {
    saveGuildToDb(message.guildId, message.guild?.name ?? 'Unknown Guild');
    saveUserToDb(message.author.id, message.author.username, message.guildId);
    return saveMessage(message);
}

function getAllMessagesContentFromDb() {
    return getAllMessagesContent();
}

function getAIConversationHistory(message){
    const resetTimeStr = getResetTime();
   return getAIDialogue(message.channelId, message.client.user.id, resetTimeStr);

}


module.exports = { saveMessageSafely, getAllMessagesContentFromDb, getAIConversationHistory };