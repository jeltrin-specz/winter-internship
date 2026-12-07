import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
const PORT = process.env.PORT || 5000;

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
