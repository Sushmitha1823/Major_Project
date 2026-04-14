const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:3001'], credentials: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const authRoutes = require('./routes/auth');
const landRoutes = require('./routes/land');
const chatbotRoutes = require('./routes/chatbot');
const datasetRoutes = require('./routes/datasetAdmin');

app.use('/api/auth', authRoutes);
app.use('/api/land', landRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/dataset', datasetRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'SAMS Backend Running ✅' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
