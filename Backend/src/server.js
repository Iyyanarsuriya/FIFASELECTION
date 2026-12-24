import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/db.js';
import './models/User.js';
import './models/Player.js';
import './models/MedicalCampaign.js';
import userRoutes from './routes/userRoutes.js';
import playerRoutes from './routes/playerRoutes.js';
import medicalRoutes from './routes/medicalRoutes.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database: process.env.DB_NAME || 'fifaSelection' });
});

app.use('/api/users', userRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/medical', medicalRoutes);

connectDatabase()
  .then(() => {
    console.log(`Connected to MySQL database: ${process.env.DB_NAME || 'fifaSelection'}`);
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to MySQL:', error.message);
    process.exit(1);
  });
