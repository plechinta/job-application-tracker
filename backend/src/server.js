import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Server is running' })
})

const PORT = process.env.PORT || 5000;

connectDB()

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});