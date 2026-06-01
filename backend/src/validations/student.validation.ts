import Joi from 'joi';

const getStudents = {
  query: Joi.object().keys({
    name: Joi.string(),
    enrollmentStatus: Joi.string(),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const getActionCenter = {
  params: Joi.object().keys({
    id: Joi.string().required(),
  }),
};

export default {
  getStudents,
  getActionCenter,
};
