import express from 'express';
import cors from 'cors';
import feedbackRoutes from './routes/feedback.route.js';
import errorHandler from './middlewares/errorHandlers.middleware.js';


const app = express();


app.use(cors());
app.use(express.json({ limit: '12mb' }));


app.use('/api/feedback', feedbackRoutes);


app.get('/', (req, res) => res.json({ message: 'Feedback API' }));


app.use(errorHandler);


export default app;