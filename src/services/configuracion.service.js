import { pool } from '../config/db.js';

export const fetchConfiguraciones = async () => {
  const [results] = await pool.execute('SELECT * FROM configuraciones');

  const configObj = {};
  results.forEach(row => {
    configObj[row.clave] = row.valor;
  });

  return configObj;
};