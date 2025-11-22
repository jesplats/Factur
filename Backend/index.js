import express from "express";
import cors from "cors";
import mysql from "mysql2";
//import facturaRouter from "./routes/factura.js";

//app.use("/factura", facturaRouter);


const app = express();
app.use(cors());
app.use(express.json());

// Conexión BD
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "BD_PR"
});

// Ruta para guardar productos
app.post("/productos", (req, res) => {
  const { nombre, cantidad, costo } = req.body;

  const total = cantidad * costo;

  const sql = "INSERT INTO productos (nombre, precio, cantidad, total) VALUES (?, ?, ?, ?)";
  db.query(sql, [nombre, costo, cantidad, total], (err, result) => {
    if (err) {
      console.error("Error en MySQL:", err);
      return res.status(500).send("Error guardando en BD");
    }
    res.send({ message: "Productos guardado correctamente" });
  });
});

// Iniciar servidor
app.listen(3001, () => {
  console.log("Servidor backend corriendo en puerto 3001");
});
