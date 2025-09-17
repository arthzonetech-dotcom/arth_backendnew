// Routes setup
import express from 'express';
import { handleContactForm } from '../controllers/index.js';

const setRoutes = (app) => {
  const router = express.Router();
  router.post('/contact', handleContactForm);
  app.use('/api', router);
};

export default setRoutes;