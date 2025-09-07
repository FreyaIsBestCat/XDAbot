const { updateResetTime } = require('../../src/services/configService.js');
const {  PermissionsBitField, MessageFlags } = require("discord.js");
const { devs } = require('../../config/config.json')

module.exports = {
    name: 'reset-memory',
    description: 'Resets the memory of the chatbot.',
    permissionsRequired: [],
    callback: async (interaction) => {
        if (!interaction.member.permissions.has(PermissionsBitField.Flags.Administrator) && !devs.includes(interaction.member.id)){
            return interaction.reply({ content: "You are not authorized to use this command.", flags: MessageFlags.Ephemeral });
        }
      
        updateResetTime();

        await interaction.channel.send(`Fuck my toaster life. Head is now empty.`);
    }
};