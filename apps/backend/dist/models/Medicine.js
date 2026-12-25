"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Medicine = void 0;
var _mongoose = require("mongoose");
const medicineSchema = new _mongoose.Schema({
  name: {
    type: String,
    required: true,
    index: true,
    trim: true
  },
  sanskritName: {
    type: String,
    required: true,
    trim: true
  },
  commonName: {
    type: String,
    required: true,
    trim: true
  },
  formulationType: {
    type: String,
    required: true,
    enum: ['Churna', 'Vati', 'Asava/Arishta', 'Taila', 'Ghrita', 'Kashaya', 'Avaleha', 'Bhasma']
  },
  keyIngredients: [String],
  classicalIndications: [String],
  traditionalUses: {
    type: String,
    required: true
  },
  safetyPrecautions: [String],
  contraindications: [String],
  knownInteractions: [String],
  classicalReferenceSource: {
    type: String,
    required: true
  },
  standardDosageNotes: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});
medicineSchema.index({
  name: 'text',
  sanskritName: 'text',
  commonName: 'text',
  classicalIndications: 'text'
});
const Medicine = exports.Medicine = (0, _mongoose.model)('Medicine', medicineSchema);