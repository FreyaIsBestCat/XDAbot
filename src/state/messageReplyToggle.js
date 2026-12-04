const MESSAGE_REPLY_MODES = {
    LEGACY: 'legacy',
    LIVELY: 'lively',
    DISABLED: 'disabled',
};

let messageReplyMode = MESSAGE_REPLY_MODES.LIVELY;

function getMessageReplyMode() {
    return messageReplyMode;
}

function setMessageReplyMode(mode) {
    if (!Object.values(MESSAGE_REPLY_MODES).includes(mode)) {
        throw new Error(`Invalid message reply mode: ${mode}`);
    }

    messageReplyMode = mode;
}

function isMessageReplyDisabled() {
    return messageReplyMode === MESSAGE_REPLY_MODES.DISABLED;
}

function setMessageReplyDisabled(disabled) {
    messageReplyMode = disabled ? MESSAGE_REPLY_MODES.DISABLED : MESSAGE_REPLY_MODES.LIVELY;
}

module.exports = {
    MESSAGE_REPLY_MODES,
    getMessageReplyMode,
    setMessageReplyMode,
    isMessageReplyDisabled,
    setMessageReplyDisabled,
};
