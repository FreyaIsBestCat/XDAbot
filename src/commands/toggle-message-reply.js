const { ApplicationCommandOptionType, MessageFlags } = require("discord.js");
const { devs } = require('../../config/config.json');
const { MESSAGE_REPLY_MODES, setMessageReplyMode, getMessageReplyMode } = require('../state/messageReplyToggle.js');

const MODE_LABELS = {
    [MESSAGE_REPLY_MODES.LEGACY]: 'Legacy Mode',
    [MESSAGE_REPLY_MODES.LIVELY]: 'Lively Mode',
    [MESSAGE_REPLY_MODES.DISABLED]: 'Disabled',
};

module.exports = {
    name: 'toggle-message-reply',
    description: 'Sets how the bot responds to direct mentions.',
    options: [
        {
            name: 'mode',
            description: 'Choose the message reply mode.',
            type: ApplicationCommandOptionType.String,
            required: true,
            choices: [
                {
                    name: MODE_LABELS[MESSAGE_REPLY_MODES.LEGACY],
                    value: MESSAGE_REPLY_MODES.LEGACY,
                },
                {
                    name: MODE_LABELS[MESSAGE_REPLY_MODES.LIVELY],
                    value: MESSAGE_REPLY_MODES.LIVELY,
                },
                {
                    name: MODE_LABELS[MESSAGE_REPLY_MODES.DISABLED],
                    value: MESSAGE_REPLY_MODES.DISABLED,
                },
            ],
        }
    ],
    permissionsRequired: [],
    callback: async (interaction) => {
        if (!devs.includes(interaction.member.id)) {
            return interaction.reply({ content: "You are not authorized to use this command.", flags: MessageFlags.Ephemeral });
        }

        const mode = interaction.options.getString('mode');
        setMessageReplyMode(mode);

        const modeLabel = MODE_LABELS[getMessageReplyMode()];
        await interaction.reply({ content: `Message replies are now set to ${modeLabel}.` });
    }
};
