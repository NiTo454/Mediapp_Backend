import { Router } from 'express';
import { marcarComoSincronizado } from '../controllers/sincronizacion.controller.js';
import { validate } from '../middlewares/validator.middleware.js';
import { sincronizacionSchema } from '../schemas/sincronizacion.schema.js';

const router = Router();

router.post('/sincronizar', validate(sincronizacionSchema), marcarComoSincronizado);

export default router;