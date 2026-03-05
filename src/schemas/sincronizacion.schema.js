import Joi from 'joi';

export const sincronizacionSchema = Joi.object({
  registros: Joi.array().items(Joi.object({
    tabla: Joi.string().required(),
    id: Joi.number().integer().required()
  })).min(1).required()
});