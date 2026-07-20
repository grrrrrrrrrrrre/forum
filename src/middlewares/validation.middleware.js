import Joi from 'joi';

const schemas = {
    createPost: Joi.object({
        title: Joi.string().required(),
        content: Joi.string().required(),
        tags: Joi.array().items(Joi.string()).optional()
    }),

    addComment: Joi.object({
        message: Joi.string().required()
    }),

    updatePost: Joi.object({
        title: Joi.string().optional(),
        content: Joi.string().optional(),
        tags: Joi.array().items(Joi.string()).optional()
    }),

    dateFormatPeriod: Joi.object({
        dateFrom: Joi.date().iso().required(),
        dateTo: Joi.date().iso().required().greater(Joi.ref('dateFrom'))
    })
}

const validate = (schemaName, target = 'body') => (req, res, next) => {
    const schema = schemas[schemaName];
    if (!schema) return next(new Error(`Invalid schema name: ${schemaName}`));
    const {error} = schema.validate(req[target]);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message,
            code: 400,
            status: "Bad Request",
            timestamp: new Date().toISOString(),
            path: req.path
        });
    }
    next();
}

export default validate;