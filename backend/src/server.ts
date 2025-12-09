import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import todoRoutes from './routes/todos';
import categoryRoutes from './routes/categories';
import db from './database';

const app = express();
const PORT = process.env.PORT || 3001;
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
db.initializeDefaultCategories();
app.use('/api/todos', todoRoutes);
app.use('/api/categories', categoryRoutes);
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Todo App API is running' });
});
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;