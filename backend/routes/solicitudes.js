const express = require("express");
const { connection } = require("../db");
const router = express.Router();

// Crear solicitud
router.post("/solicitudes", (req, res) => {
  const { empleado_id, fecha_desde, fecha_hasta, dias, motivo, contacto, observaciones } = req.body;

  // Validar que no falten campos obligatorios
  if (!empleado_id || !fecha_desde || !fecha_hasta) {
    return res.status(400).json({ message: "Faltan datos obligatorios" });
  }

  const sql = `
    INSERT INTO solicitudes (empleado_id, fecha_desde, fecha_hasta, dias, motivo, contacto, observaciones)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  connection.query(sql, [empleado_id, fecha_desde, fecha_hasta, dias, motivo, contacto, observaciones], (err) => {
    if (err) {
      console.error("Error al guardar solicitud:", err);
      return res.status(500).json({ message: "Error al guardar la solicitud" });
    }
    res.json({ message: "✅ Solicitud registrada correctamente" });
  });
});

// Obtener solicitudes
router.get("/solicitudes", (req, res) => {
  const sql = `
    SELECT s.*, u.nombre AS nombre_empleado
    FROM solicitudes s
    JOIN usuarios u ON s.empleado_id = u.id
  `;
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error al obtener solicitudes" });
    res.json(results);
  });
});

// Actualizar estado
router.put("/solicitudes/:id", (req, res) => {
  const { estado } = req.body;
  const { id } = req.params;

  connection.query("UPDATE solicitudes SET estado = ? WHERE id = ?", [estado, id], (err) => {
    if (err) {
      console.error("Error al actualizar estado:", err);
      return res.status(500).json({ message: "Error al actualizar" });
    }
    res.json({ message: "Estado actualizado correctamente" });
  });
});

module.exports = router;
