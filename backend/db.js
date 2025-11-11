const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "bedho5nrvdmorosqs0cx-mysql.services.clever-cloud.com",
  user: "u5zsww2kwrpcoain",
  password: "paIs6huJZ2fCiOU4rI0C",
  database: "bedho5nrvdmorosqs0cx",
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error("❌ Error al conectar a la base:", err);
  } else {
    console.log("✅ Conectado a la base de datos de Clever Cloud");
  }
});

module.exports = { connection };
