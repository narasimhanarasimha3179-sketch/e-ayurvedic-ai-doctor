"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CatalogController = void 0;
var _store = require("../services/store.service");
class CatalogController {
  static async listMedicines(req, res) {
    const {
      search,
      formulation
    } = req.query;
    let list = await _store.dbStore.medicines.find();
    if (formulation) {
      list = list.filter(m => m.formulationType === formulation);
    }
    if (search) {
      const q = search.toString().toLowerCase();
      list = list.filter(m => m.name.toLowerCase().includes(q) || m.commonName?.toLowerCase().includes(q) || m.classicalIndications?.some(ci => ci.toLowerCase().includes(q)));
    }
    res.status(200).json({
      success: true,
      data: list,
      total: list.length,
      timestamp: new Date().toISOString()
    });
  }
  static async getMedicineById(req, res) {
    const med = await _store.dbStore.medicines.findById(req.params.id);
    if (!med) {
      res.status(404).json({
        success: false,
        message: 'Medicine not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    res.status(200).json({
      success: true,
      data: med,
      timestamp: new Date().toISOString()
    });
  }
  static async listPlants(req, res) {
    const {
      search
    } = req.query;
    let list = await _store.dbStore.medicinalPlants.find();
    if (search) {
      const q = search.toString().toLowerCase();
      list = list.filter(p => p.botanicalName.toLowerCase().includes(q) || p.sanskritName.toLowerCase().includes(q) || p.commonNames?.some(cn => cn.toLowerCase().includes(q)));
    }
    res.status(200).json({
      success: true,
      data: list,
      total: list.length,
      timestamp: new Date().toISOString()
    });
  }
  static async getPlantById(req, res) {
    const plant = await _store.dbStore.medicinalPlants.findById(req.params.id);
    if (!plant) {
      res.status(404).json({
        success: false,
        message: 'Plant not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    res.status(200).json({
      success: true,
      data: plant,
      timestamp: new Date().toISOString()
    });
  }
  static async listArticles(req, res) {
    const {
      category
    } = req.query;
    let list = await _store.dbStore.articles.find({
      isPublished: true
    });
    if (category) {
      list = list.filter(a => a.category === category);
    }
    res.status(200).json({
      success: true,
      data: list,
      total: list.length,
      timestamp: new Date().toISOString()
    });
  }
  static async getArticleBySlug(req, res) {
    const article = await _store.dbStore.articles.findOne({
      slug: req.params.slug
    });
    if (!article) {
      res.status(404).json({
        success: false,
        message: 'Article not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    res.status(200).json({
      success: true,
      data: article,
      timestamp: new Date().toISOString()
    });
  }
}
exports.CatalogController = CatalogController;