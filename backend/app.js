import express from 'express';
import userRoutes from './routes/UserRoute.js';
import aiRoutes from './routes/temp.js';
import cors from 'cors';
import logger from './middlewares/logger.js';

const app = express();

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

export default app;