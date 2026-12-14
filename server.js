require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Database connected'))
  .catch(err => console.error('Connection error:', err));

// Define the "day book" data model
const EntrySchema = new mongoose.Schema({
  title: String,
  content: String,
  date: { type: Date, default: Date.now }
});
const Entry = mongoose.model('Entry', EntrySchema);

// Interface for getting all entries
app.get('/api/entries', async (req, res) => {
  const entries = await Entry.find().sort({ date: -1 });
  res.json(entries);
});

// Interface for adding an entry
app.post('/api/entries', async (req, res) => {
  const entry = new Entry(req.body);
  await entry.save();
  res.status(201).json(entry);
});

// Important: listen on 0.0.0.0 to allow external access
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on port ${PORT}`);
});