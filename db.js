const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: true,
  // Sur Render, DB_SSL=true chiffre la connexion vers Railway
  // (le certificat n'est pas vérifié : suffisant pour ce laboratoire)
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined
});

connection.connect((err) => {
  if (err) {
    console.error("Erreur de connexion MySQL :", err);
  } else {
    console.log("Connexion MySQL réussie");
  }
});

module.exports = connection;
