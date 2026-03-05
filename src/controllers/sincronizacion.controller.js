import * as SincronizacionService from '../services/sincronizacion.service.js';

// --- CONTROLADOR PARA MARCAR REGISTROS COMO SINCRONIZADOS ---
export const marcarComoSincronizado = async (req, res) => {
  const { registros } = req.body;
  const usuario_id = req.user.id;

  await SincronizacionService.syncRegistros(registros, usuario_id);

  res.json({ mensaje: `${registros.length} registros sincronizados exitosamente` });
};