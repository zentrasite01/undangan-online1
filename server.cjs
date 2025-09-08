// server.cjs
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi ke MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // ganti sesuai user MySQL kamu
  password: "",       // isi password MySQL
  database: "undangan_db"
});

// Tes koneksi
db.connect((err) => {
  if (err) {
    console.error("❌ MySQL gagal terkoneksi:", err);
    return;
  }
  console.log("✅ MySQL terkoneksi");
});

// Endpoint simpan ucapan
app.post("/api/ucapan", (req, res) => {
  const { nama, pesan, konfirmasi } = req.body;

  if (!nama || !pesan || !konfirmasi) {
    return res.status(400).json({ error: "Semua field wajib diisi" });
  }

  const sql = "INSERT INTO ucapans (nama, pesan, konfirmasi) VALUES (?, ?, ?)";
  db.query(sql, [nama, pesan, konfirmasi], (err, result) => {
    if (err) {
      console.error("❌ Gagal insert:", err);
      return res.status(500).json({ error: "Gagal menyimpan ucapan" });
    }
    res.json({
      id: result.insertId,
      nama,
      pesan,
      konfirmasi,
    });
  });
});

// Endpoint ambil semua ucapan
app.get("/api/ucapan", (req, res) => {
  const sql = "SELECT * FROM ucapans ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Gagal mengambil data" });
    }
    res.json(results);
  });
});

// Jalankan server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
