const { db } = require('./db');

const UPDATE_CONFIG = 'INSERT OR REPLACE INTO config (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)';
const GET_VALUE = `SELECT value FROM config WHERE key = ?`;

function update(key, value) {
    return db.prepare(UPDATE_CONFIG).run(key, value);
}

function get(key) {
    return db.prepare(GET_VALUE).get(key);
}

module.exports = {update, get}