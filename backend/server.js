require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/students', studentRoutes);

const start = async () => {
  await connectDB();
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

start();