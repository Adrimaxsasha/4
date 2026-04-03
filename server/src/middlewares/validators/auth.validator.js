const Joi = require("joi");

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      message: "Validation error",
      details: error.details.map((d) => d.message),
    });
  }

  next();
};

const coderRegistrationSchema = Joi.object({
  first_name: Joi.string().trim().min(2).max(50).required(),
  last_name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  description: Joi.string().max(500).optional(),  // cambiado de 'about'
  avatar: Joi.string().uri().optional(),         // opcional, para avatar
});

const managerRegistrationSchema = Joi.object({
  first_name: Joi.string().trim().min(2).max(50).required(),
  last_name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  avatar: Joi.string().uri().optional(),         // opcional, para avatar
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = {
  validateCoderRegistration: validate(coderRegistrationSchema),
  validateManagerRegistration: validate(managerRegistrationSchema),
  validateLogin: validate(loginSchema),
};