import express from 'express';
import dotenv from 'dotenv';
import routes from './routes';
import { authRoutes } from './routes/auth.routes';

dotenv.config();

const app = express();

app.use(express.json());

app.use(routes);
app.use(authRoutes)

app.listen(3333, () => {
  console.log('Servidor rodando na porta 3333');
});