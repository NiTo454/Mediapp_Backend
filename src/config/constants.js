/**
 * Roles de usuario en el sistema.
 */
export const ROLES = {
  ADMIN: 1, // Rol de Administrador
  JEFE_DE_AREA: 2,
  EMPLEADO: 3,
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100
};

export const ALLOWED_TABLES = [
  'cortes_servicio', 'entregas_individuales', 'entregas_edificio',
  'infraestructura', 'medidores', 'notificadores'
];

export const USER_STATUS = {
  ACTIVE: 1,
  INACTIVE: 0
};

export const ADMIN_ACTIONS = {
  UPDATE_USER_STATUS: 'UPDATE_USER_STATUS',
  UPDATE_USER_DETAILS: 'UPDATE_USER_DETAILS',
  CREATE_USER: 'CREATE_USER',
  DELETE_RECORD: 'DELETE_RECORD',
  UPDATE_CONFIGURATIONS: 'UPDATE_CONFIGURATIONS',
  RESET_USER_PASSWORD: 'RESET_USER_PASSWORD'
};