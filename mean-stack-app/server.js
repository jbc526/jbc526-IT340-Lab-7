const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://127.0.0.1:27017/lab7db';
const PORT = 3000;

const app = express();
app.use(cors());
app.use(express.json());

// Database schema and model
const noteSchema = new mongoose.Schema({ msg: String }, { collection: 'notes' });
const Note = mongoose.model('Note', noteSchema);

// API route
app.get('/', async (_req, res) => {
  try {
    const note = await Note.findOne();
    res.json({ ok: true, message: note?.msg || 'No messages in database yet' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});
//New Route: Get all notes
app.get('/api/notes', async (req, res) => {
try{
const notes = await Note.find();
res.json(notes);
} catch (err){
console.error('Error fetching notes:', err);
res.status(500).json({message: 'Error fetching notes' });
}
});
// Start server and connect to MongoDB
async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ Error starting server:', err);
    process.exit(1);
  }
}

start();

