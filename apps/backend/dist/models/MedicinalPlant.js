"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MedicinalPlant = void 0;
var _mongoose = require("mongoose");
const medicinalPlantSchema = new _mongoose.Schema({
  botanicalName: {
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true
  },
  sanskritName: {
    type: String,
    required: true,
    index: true,
    trim: true
  },
  commonNames: [String],
  ayurvedicProperties: {
    rasa: [String],
    guna: [String],
    virya: String,
    vipaka: String,
    prabhava: String,
    doshaAction: String
  },
  therapeuticUses: [String],
  partsUsed: [String],
  morphologyDescription: {
    type: String,
    required: true
  },
  safetyWarnings: [String],
  referenceImageUrls: [String]
}, {
  timestamps: true
});
medicinalPlantSchema.index({
  botanicalName: 'text',
  sanskritName: 'text',
  commonNames: 'text'
});
const MedicinalPlant = exports.MedicinalPlant = (0, _mongoose.model)('MedicinalPlant', medicinalPlantSchema);