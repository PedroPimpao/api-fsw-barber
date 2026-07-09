import { Router, Request, Response } from 'express';

export const authRoutes = Router();

authRoutes.get('/auth/register', (_req: Request, res: Response) => {
  res.json({
    message: 'Register Route',
  });
});

authRoutes.get('/auth/login', (_req: Request, res: Response) => {
  res.json({
    message: 'Login route',
  });
});

authRoutes.get('/auth/google', (_req: Request, res: Response) => {
  res.json({
    message: 'Google Auth Route',
  });
});

authRoutes.get('/auth/google/callback', (_req: Request, res: Response) => {
  res.json({
    message: 'Google Auth Route',
  });
});

authRoutes.get('/auth/github', (_req: Request, res: Response) => {
  res.json({
    message: 'Google Auth Route',
  });
});

authRoutes.get('/auth/github/callback', (_req: Request, res: Response) => {
  res.json({
    message: 'Google Auth Route',
  });
});
