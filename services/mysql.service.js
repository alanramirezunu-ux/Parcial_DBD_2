const mysql = require('mysql2/promise');
const { configTalento, configEmpleos } = require('../env/mysqlConfig');

const poolTalento = mysql.createPool(configTalento);
const poolEmpleos = mysql.createPool(configEmpleos);

module.exports = { poolTalento, poolEmpleos };