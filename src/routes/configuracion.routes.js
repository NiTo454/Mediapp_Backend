import { Router } from 'express';
import { obtenerConfiguraciones } from '../controllers/configuracion.controller.js';

const router = Router();

router.get('/configuraciones', obtenerConfiguraciones);

export default router;