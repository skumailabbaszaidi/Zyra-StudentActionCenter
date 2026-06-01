import { Router } from 'express';
import studentRoute from './student.route';
import taskRoute from './task.route';

const router = Router();

const defaultRoutes = [
  {
    path: '/students',
    route: studentRoute,
  },
  {
    path: '/tasks',
    route: taskRoute,
  },
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
