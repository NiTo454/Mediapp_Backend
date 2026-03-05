import Joi from 'joi';

export const infraestructuraSchema = Joi.object({
  descripcion: Joi.string().trim().required(),
  latitud: Joi.number().required(),
  longitud: Joi.number().required()
});