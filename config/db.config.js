const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: '93.127.158.95',
    user: 'site',
    password: 'rayith',
    database: 'site',
    port: 3306
});

// Ne PAS appeler connection.connect() ici - juste exporter
module.exports = connection;
