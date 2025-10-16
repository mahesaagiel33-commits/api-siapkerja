const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// In-memory data (employees)
let employees = [
  { id: 1, name: "Agil Norma", email: "agil@example.com", position: "Intern" },
  { id: 2, name: "Mahesa Agiel", email: "mahesa@example.com", position: "Intern" }
];

// Helper: standardized JSON response
function jsonResponse(res, status, success, message, data=null) {
  const payload = { success, message };
  if (data !== null) payload.data = data;
  return res.status(status).json(payload);
}

// GET /employees - list all employees
app.get("/employees", (req, res) => {
  return jsonResponse(res, 200, true, "Daftar karyawan berhasil diambil", employees);
});

// GET /employees/:id - get employee detail
app.get("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) {
    return jsonResponse(res, 400, false, "ID harus berupa angka");
  }
  const emp = employees.find(e => e.id === id);
  if (!emp) {
    return jsonResponse(res, 404, false, `Karyawan dengan ID ${id} tidak ditemukan`);
  }
  return jsonResponse(res, 200, true, "Detail karyawan ditemukan", emp);
});

// POST /employees - create new employee
app.post("/employees", (req, res) => {
  const { name, email, position } = req.body;
  // Basic validation
  if (!name || !email) {
    return jsonResponse(res, 400, false, "Field 'name' dan 'email' wajib diisi");
  }
  // simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return jsonResponse(res, 400, false, "Format email tidak valid");
  }
  const newId = employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1;
  const newEmployee = { id: newId, name, email, position: position || null };
  employees.push(newEmployee);
  return jsonResponse(res, 201, true, "Karyawan baru berhasil ditambahkan", newEmployee);
});

// PUT /employees/:id - update employee (optional)
app.put("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) return jsonResponse(res, 400, false, "ID harus berupa angka");
  const empIndex = employees.findIndex(e => e.id === id);
  if (empIndex === -1) return jsonResponse(res, 404, false, `Karyawan dengan ID ${id} tidak ditemukan`);
  const { name, email, position } = req.body;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(res, 400, false, "Format email tidak valid");
  }
  // Update fields if provided
  if (name) employees[empIndex].name = name;
  if (email) employees[empIndex].email = email;
  if (position !== undefined) employees[empIndex].position = position;
  return jsonResponse(res, 200, true, "Karyawan berhasil diperbarui", employees[empIndex]);
});

// DELETE /employees/:id - delete employee (optional)
app.delete("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) return jsonResponse(res, 400, false, "ID harus berupa angka");
  const empIndex = employees.findIndex(e => e.id === id);
  if (empIndex === -1) return jsonResponse(res, 404, false, `Karyawan dengan ID ${id} tidak ditemukan`);
  const removed = employees.splice(empIndex, 1)[0];
  return jsonResponse(res, 200, true, "Karyawan berhasil dihapus", removed);
});

// Root
app.get("/", (req, res) => {
  return jsonResponse(res, 200, true, "API SiapKerja - Agil Norma", { endpoints: ["/employees", "/employees/:id"] });
});

app.listen(port, () => {
  console.log(`✅ Server berjalan di http://localhost:${port}`);
});
