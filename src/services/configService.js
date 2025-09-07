const { update, get } = require('../repository/configRepository');


function updateResetTime() {

    return update('global_memory_reset',new Date(Date.now()).toISOString());

}

function getResetTime() {
    const result = get('global_memory_reset').value;
    return result
}



module.exports = { updateResetTime, getResetTime }