import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './routes/UserRoute.js';
import aiRoutes from './routes/temp.js';
import cors from 'cors';
import logger from './middlewares/logger.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.get('/', (_request, response) => {
    response.json({
        message: 'User API is running',
        endpoints: ['/api/user', '/api/users', '/api/ai/test'],
    });
});

app.use(['/api/user', '/api/users'], userRoutes);
app.use('/api/ai', aiRoutes);

async function startServer() {
    const mongoUrl = process.env.MONGODB_URI;
    if (!mongoUrl) {
        throw new Error('MONGODB_URI environment variable is required');
    }

    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB');

    const userCollection = mongoose.connection.collection('users');
    const indexes = await userCollection.indexes();
    const staleUsernameIndex = indexes.find((index) => index.name === 'username_1');

    if (staleUsernameIndex) {
        await userCollection.dropIndex('username_1');
        console.log('Dropped stale unique index: username_1');
    }

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exitCode = 1;
});
