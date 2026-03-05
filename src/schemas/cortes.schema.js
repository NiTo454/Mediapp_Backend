import Joi from 'joi';

export const corteServicioSchema = Joi.object({
  numero_cuenta: Joi.string().trim().required(),
  numero_medidor: Joi.string().trim().required(),
  suspension_agua: Joi.boolean().required(),
  suspension_drenaje: Joi.boolean().required(),
  latitud: Joi.number().required(),
  longitud: Joi.number().required(),
  precision_gps: Joi.number().required()
});