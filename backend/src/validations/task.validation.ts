import Joi from 'joi';

const updateTaskStatus = {
  params: Joi.object().keys({
    taskId: Joi.string().required(),
  }),
  body: Joi.object().keys({
    status: Joi.string().required().valid('todo', 'in_progress', 'completed'),
  }),
};

export default {
  updateTaskStatus,
};
