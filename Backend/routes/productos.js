import express from "express";
import { db } from "../database.js";

const router = express.Router();

// Guardar producto
router.post("/", (req, res) => {
  const { nombre, cantidad, costo } = req.body;

  const total = cantidad * costo;

  const sql = "INSERT INTO productos (nombre, precio, cantidad, total) VALUES (?, ?, ?, ?)";
  db.query(sql, [nombre, costo, cantidad, total], (err, result) => {
    if (err) {
      console.error("Error en MySQL:", err);
      return res.status(500).send("Error guardando en BD");
    }
    res.send({ message: "Producto guardado correctamente" });
  });
});

export default router;
