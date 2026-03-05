import * as ConfiguracionService from '../services/configuracion.service.js';

// --- CONTROLADOR PARA OBTENER CONFIGURACIONES ---
export const obtenerConfiguraciones = async (req, res) => {
  const configObj = await ConfiguracionService.fetchConfiguraciones();
  res.json(configObj);
};