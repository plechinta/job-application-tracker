import express from 'express'
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';


const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.get('/api/health', (req, res) => {
    res.status(200).send({ status: 'ok', message: 'Server is running' })
})

export default app;

