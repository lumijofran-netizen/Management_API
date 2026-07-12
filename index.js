import express from 'express';
import  crypto  from 'crypto';

const app = express();
app.use(express.json());

let categories = [];
let tasks = [];

// ==========================================
// 1. POST /api/categories — Membuat kategori baru
// ==========================================
app.post('/api/categories', (req, res) => {
  const { name } = req.body;

  if (!name || name.trim() === "") {
    return res.status(400).json({ message: "Nama kategori wajib diisi!" });
  }
  if (name.length > 50) {
    return res.status(400).json({ message: "Nama kategori maksimal 50 karakter!" });
  }

  const newCategory = {
    id: crypto.randomUUID(), // Format GUID otomatis
    name: name,
    createdAt: new Date()
  };

  categories.push(newCategory);
  res.status(201).json(newCategory);
});

// ==========================================
// 2. GET /api/categories — Menampilkan seluruh daftar kategori
// ==========================================
app.get('/api/categories', (req, res) => {
  res.json(categories);
});

// ==========================================
// 3. POST /api/tasks — Membuat tugas baru (wajib validasi CategoryId)
// ==========================================
app.post('/api/tasks', (req, res) => {
  const { title, description, categoryId, status, dueDate } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Title wajib diisi!" });
  }
  if (title.length > 100) {
    return res.status(400).json({ message: "Title maksimal 100 karakter!" });
  }

  // Validasi apakah CategoryId benar-benar ada
  const categoryExists = categories.find(c => c.id === categoryId);
  if (!categoryExists) {
    return res.status(400).json({ message: "CategoryId tidak ditemukan di database!" });
  }

  const newTask = {
    id: crypto.randomUUID(), // Format GUID
    title: title,
    description: description || null,
    categoryId: categoryId,
    status: status || 'Todo',
    dueDate: dueDate ? new Date(dueDate) : null,
    createdAt: new Date(),
    updatedAt: null,
    isDeleted: false // Fitur soft delete
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ==========================================
// 4. GET /api/tasks — Menampilkan daftar tugas (Filter & Pagination)
// ==========================================
app.get('/api/tasks', (req, res) => {
  const { status, categoryId, page = 1, pageSize = 10 } = req.query;

  // Hanya ambil data yang BELUM dihapus (isDeleted == false)
  let filteredTasks = tasks.filter(t => !t.isDeleted);

  // Filter Status
  if (status) {
    filteredTasks = filteredTasks.filter(t => t.status === status);
  }

  // Filter CategoryId
  if (categoryId) {
    filteredTasks = filteredTasks.filter(t => t.categoryId === categoryId);
  }

  // Logika Pagination
  const limit = parseInt(pageSize);
  const offset = (parseInt(page) - 1) * limit;
  const paginatedTasks = filteredTasks.slice(offset, offset + limit);

  res.json(paginatedTasks);
});

// ==========================================
// 5. GET /api/tasks/{id} — Detail satu tugas (Termasuk Nama Kategori)
// ==========================================
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id && !t.isDeleted);
  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan!" });

  // Ambil nama kategori untuk digabungkan ke respon
  const category = categories.find(c => c.id === task.categoryId);
  
  const responseData = {
    ...task,
    Category: {
      name: category ? category.name : "Tanpa Kategori"
    }
  };

  res.json(responseData);
});

// ==========================================
// 6. PUT /api/tasks/{id} — Memperbarui data tugas (Otomatis UpdatedAt jika status berubah)
// ==========================================
app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id && !t.isDeleted);
  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan!" });

  const { title, description, categoryId, status, dueDate } = req.body;

  // Cek perubahan status untuk mengupdate updatedAt otomatis
  if (status && status !== task.status) {
    task.updatedAt = new Date();
  }

  if (title) task.title = title;
  if (description !== undefined) task.description = description;
  if (categoryId) {
    const categoryExists = categories.find(c => c.id === categoryId);
    if (categoryExists) task.categoryId = categoryId;
  }
  if (status) task.status = status;
  if (dueDate !== undefined) task.dueDate = dueDate ? new Date(dueDate) : null;

  res.json({ message: "Tugas berhasil diperbarui!", data: task });
});

// ==========================================
// 7. PATCH /api/tasks/{id}/status — Mengubah status tugas saja
// ==========================================
app.patch('/api/tasks/:id/status', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id && !t.isDeleted);
  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan!" });

  const { status } = req.body;
  if (!status) return res.status(400).json({ message: "Status wajib dikirim!" });

  task.status = status;
  task.updatedAt = new Date(); // Otomatis perbarui field UpdatedAt

  res.json({ message: "Status tugas berhasil diubah!", data: task });
});

// ==========================================
// 8. DELETE /api/tasks/{id} — Soft Delete (isDeleted = true)
// ==========================================
app.delete('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id && !t.isDeleted);
  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan atau sudah dihapus!" });

  // Soft delete: set isDeleted menjadi true
  task.isDeleted = true;

  res.json({ message: "Tugas berhasil dihapus (Soft Delete)!" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server REST API berjalan mulus di http://localhost:${PORT}`);
});