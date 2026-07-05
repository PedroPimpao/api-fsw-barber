import { Router, Request, Response } from 'express';

const routes = Router();

routes.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'API funcionando!'
  });
});

export default routes;