
require('dns').setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
app.get('/', (req, res) => { res.send('backend is running') });

app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("Mongo Error:", err));

// Task ka structure
const Task = mongoose.model('Task', new mongoose.Schema({
  title: String,
  completed: { type: Boolean, default: false },
  priority: { type: String, default: "Medium" },
  dueDate: { type: String, default: "" }
}));

// Saare task dikhao
app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Naya task banao
app.post('/api/tasks', async (req, res) => {
  const task = new Task({
    title: req.body.title,
    priority: req.body.priority || "Medium",
    dueDate: req.body.dueDate || ""
  });
  await task.save();
  res.json(task);
});

// Task update karo - Done / Edit
app.put('/api/tasks/:id', async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(task);
});

// Task delete karo
app.delete('/api/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));