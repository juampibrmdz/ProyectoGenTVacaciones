const express = require("express");
const { connection } = require("../db");

const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Faltan datos" });

  connection.query(
    "SELECT * FROM usuarios WHERE email = ? AND password = ?",
    [email, password],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Error en el servidor" });
      if (results.length === 0)
        return res.status(401).json({ message: "Credenciales incorrectas" });

      res.json({ message: "Login correcto", usuario: results[0] });
    }
  );
});

module.exports = router;
