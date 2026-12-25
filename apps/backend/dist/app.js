"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = _interopRequireDefault(require("express"));
var _cors = _interopRequireDefault(require("cors"));
var _env = require("./config/env");
var _routes = _interopRequireDefault(require("./routes"));
var _errorHandler = require("./middlewares/errorHandler");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const app = (0, _express.default)();

// Middlewares
app.use((0, _cors.default)({
  origin: (origin, callback) => {
    // Allow all in development or check allowed list
    callback(null, true);
  },
  credentials: true
}));
app.use(_express.default.json({
  limit: '15mb'
}));
app.use(_express.default.urlencoded({
  extended: true,
  limit: '15mb'
}));

// Root info
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'E-Ayurvedic AI Doctor System API Gateway',
    version: '1.0.0',
    documentation: '/docs',
    endpoints: `${_env.env.API_PREFIX}/health`,
    timestamp: new Date().toISOString()
  });
});

// Mount Central API Routes
app.use(_env.env.API_PREFIX, _routes.default);

// Global Error Handler
app.use(_errorHandler.errorHandler);
var _default = exports.default = app;