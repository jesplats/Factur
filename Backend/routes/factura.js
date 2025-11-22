import express from "express";
import PDFDocument from "pdfkit";
import { db } from "../database.js";

const router = express.Router();

router.get("/pdf", (req, res) => {
  const doc = new PDFDocument({ margin: 40 });
  const nombreArchivo = `factura_${Date.now()}.pdf`;

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=${nombreArchivo}`);

  doc.pipe(res);

  doc.fontSize(26).text("Factura de Productos", { align: "center" });
  doc.moveDown(2);

  db.query("SELECT * FROM productos", (err, productos) => {
    if (err) return res.status(500).send("Error obteniendo productos");

    let totalGeneral = 0;

    doc.fontSize(14);
    doc.text("Producto", 50);
    doc.text("Cantidad", 220);
    doc.text("Precio", 320);
    doc.text("Total", 420);

    doc.moveDown(0.5);
    doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();

    productos.forEach((p) => {
      totalGeneral += p.total;

      doc.moveDown(0.7);
      doc.text(p.nombre, 50);
      doc.text(String(p.cantidad), 220);
      doc.text(`$${p.precio}`, 320);
      doc.text(`$${p.total}`, 420);
    });

    doc.moveDown(2);

    doc.fontSize(18).text(`Total General: $${totalGeneral}`, {
      align: "right",
    });

    doc.end();
  });
});

export default router;
