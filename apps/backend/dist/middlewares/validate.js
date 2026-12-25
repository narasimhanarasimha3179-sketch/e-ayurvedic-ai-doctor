"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateRequest = void 0;
var _zod = require("zod");
const validateRequest = schema => {
  return async (req, res, next) => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof _zod.ZodError) {
        const response = {
          success: false,
          message: 'Invalid request data',
          error: error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', '),
          timestamp: new Date().toISOString()
        };
        res.status(400).json(response);
        return;
      }
      next(error);
    }
  };
};
exports.validateRequest = validateRequest;