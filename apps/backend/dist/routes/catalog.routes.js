"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _catalog = require("../controllers/catalog.controller");
const router = (0, _express.Router)();
router.get('/medicines', _catalog.CatalogController.listMedicines);
router.get('/medicines/:id', _catalog.CatalogController.getMedicineById);
router.get('/plants', _catalog.CatalogController.listPlants);
router.get('/plants/:id', _catalog.CatalogController.getPlantById);
router.get('/articles', _catalog.CatalogController.listArticles);
router.get('/articles/:slug', _catalog.CatalogController.getArticleBySlug);
var _default = exports.default = router;