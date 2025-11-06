import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import connectDB from './Database/DB.js';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(cors());

connectDB();


//Routes

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
